import { z } from "zod";

export const PUBLIC_PATHS = ["/", "/golf", "/chambres", "/restaurants", "/evenements", "/reservation"] as const;
export const periodSchema = z.object({ from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }).transform((v) => {
  const from = new Date(v.from + "T00:00:00Z");
  const to = new Date(v.to + "T00:00:00Z");
  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime()) || from.toISOString().slice(0, 10) !== v.from || to.toISOString().slice(0, 10) !== v.to || from > to || to.getTime() - from.getTime() > 365 * 86400000) throw new Error("Période invalide (366 jours maximum).");
  return { from: from.toISOString(), to: new Date(to.getTime() + 86400000).toISOString() };
});
export function presetPeriod(days: number, now = new Date()) {
  const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  return { from: new Date(end.getTime() - (days - 1) * 86400000).toISOString().slice(0, 10), to: end.toISOString().slice(0, 10) };
}
export function classifyAgent(ua: string) {
  const device = /iPad|Tablet|Android(?!.*Mobile)/i.test(ua) ? "tablet" : /Mobile|iPhone/i.test(ua) ? "mobile" : "desktop";
  const browser = /Edg\//.test(ua) ? "Edge" : /OPR\//.test(ua) ? "Opera" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Autre";
  const os = /Android/.test(ua) ? "Android" : /iPhone|iPad/.test(ua) ? "iOS" : /Windows/.test(ua) ? "Windows" : /Macintosh/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "Autre";
  return { device, browser, os };
}
export type Breakdown = { label: string; count: number; latitude?: number | null; longitude?: number | null };
export type VisitorReport = { views: number; visits: number; bookingClicks: number; daily: { day: string; views: number; visits: number }[]; devices: Breakdown[]; browsers: Breakdown[]; systems: Breakdown[]; pages: Breakdown[]; sources: Breakdown[]; countries: Breakdown[] };