import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { classifyAgent, periodSchema, PUBLIC_PATHS, type VisitorReport } from "@/lib/visitor-metrics";

async function mac(value: string, secret: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const result = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return Array.from(new Uint8Array(result), (b) => b.toString(16).padStart(2, "0")).join("");
}
const permitSchema = z.object({ visit: z.string().uuid(), expires: z.number(), country: z.string().max(2), latitude: z.number().nullable(), longitude: z.number().nullable(), device: z.enum(["desktop", "mobile", "tablet"]), browser: z.string().max(20), os: z.string().max(20) });

// Short-lived server-signed permits verify telemetry provenance before privileged writes.
export const visitorPermit = createServerFn({ method: "POST" }).handler(async () => {
  const request = getRequest();
  if (/bot|crawler|spider|headless/i.test(request.headers.get("user-agent") || "")) return null;
  const secret = process.env["LOVABLE_CRON_SECRET"];
  if (!secret) return null;
  const cf = (request as Request & { cf?: { country?: string; latitude?: string; longitude?: string } }).cf;
  const round = (v?: string) => v && Number.isFinite(Number(v)) ? Math.round(Number(v)) : null;
  const value = JSON.stringify({ visit: crypto.randomUUID(), expires: Date.now() + 86400000, country: cf?.country?.slice(0, 2) || "", latitude: round(cf?.latitude), longitude: round(cf?.longitude), ...classifyAgent(request.headers.get("user-agent") || "") });
  return { value, signature: await mac(value, secret) };
});

export const recordVisitorEvent = createServerFn({ method: "POST" })
  .inputValidator(z.object({ value: z.string().max(1000), signature: z.string().regex(/^[a-f0-9]{64}$/), id: z.string().uuid(), path: z.enum(PUBLIC_PATHS), event: z.enum(["page_view", "booking_click"]), referrer: z.string().max(253) }))
  .handler(async ({ data }) => {
    const secret = process.env["LOVABLE_CRON_SECRET"];
    if (!secret) return;
    const expected = await mac(data.value, secret);
    let diff = 0;
    for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ data.signature.charCodeAt(i);
    if (diff !== 0) throw new Error("Invalid permit");
    const permit = permitSchema.parse(JSON.parse(data.value));
    if (permit.expires < Date.now()) throw new Error("Expired permit");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("visitor_events").upsert({ id: data.id, visit_id: permit.visit, path: data.path, event_type: data.event, device: permit.device, browser: permit.browser, os: permit.os, country: permit.country, latitude: permit.latitude, longitude: permit.longitude, referrer: /^[a-z0-9.-]*$/i.test(data.referrer) ? data.referrer : "" }, { onConflict: "id", ignoreDuplicates: true });
    if (error) throw new Error("Enregistrement indisponible");
  });

export const readVisitorReport = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(periodSchema)
  .handler(async ({ data, context }) => {
    const { data: staff, error: roleError } = await context.supabase.rpc("is_staff", { _user_id: context.userId });
    if (roleError || !staff) throw new Error("Accès réservé à l’équipe");
    const { data: report, error } = await context.supabase.rpc("visitor_report", { _from: data.from, _to: data.to });
    if (error) throw new Error("Statistiques indisponibles");
    return report as unknown as VisitorReport;
  });