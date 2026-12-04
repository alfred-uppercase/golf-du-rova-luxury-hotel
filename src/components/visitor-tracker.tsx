import { useEffect, useRef } from "react";
import { useLocation } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { visitorPermit, recordVisitorEvent } from "@/lib/visitor-analytics.functions";
import { PUBLIC_PATHS } from "@/lib/visitor-metrics";
import { BOOKING_URL } from "@/lib/booking";

export function VisitorTracker() {
  const { pathname } = useLocation();
  const getPermit = useServerFn(visitorPermit);
  const record = useServerFn(recordVisitorEvent);
  const permit = useRef<ReturnType<typeof getPermit> | null>(null);
  const lastPath = useRef("");
  useEffect(() => {
    // The editor, local development and all administration/auth pages are excluded.
    if (window.location.hostname !== "golfdurova.lovable.app" || !PUBLIC_PATHS.some((p) => p === pathname) || lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (!permit.current) permit.current = getPermit();
    const path = PUBLIC_PATHS.find((p) => p === pathname);
    if (!path) return;
    let referrer = "";
    try { const u = new URL(document.referrer); if (u.hostname !== window.location.hostname) referrer = u.hostname.replace(/^www\./, ""); } catch { /* Direct visit */ }
    const send = async (event: "page_view" | "booking_click") => {
      const signed = await permit.current;
      if (signed) await record({ data: { ...signed, id: crypto.randomUUID(), path, event, referrer } });
    };
    void send("page_view").catch(() => {});
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (link?.href.startsWith(BOOKING_URL)) void send("booking_click").catch(() => {});
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname, getPermit, record]);
  return null;
}