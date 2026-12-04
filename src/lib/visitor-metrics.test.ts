import { describe, expect, it } from "vitest";
import { classifyAgent, periodSchema, presetPeriod, PUBLIC_PATHS } from "./visitor-metrics";
describe("Visitor statistics", () => {
  it("counts seven inclusive UTC days", () => {
    expect(presetPeriod(7, new Date("2026-12-04T08:00:00Z"))).toEqual({ from: "2026-11-28", to: "2026-12-04" });
  });
  it("includes the selected last date", () => {
    expect(periodSchema.parse({ from: "2026-12-01", to: "2026-12-04" }).to).toBe("2026-12-05T00:00:00.000Z");
  });
  it("rejects reversed dates", () => expect(() => periodSchema.parse({ from: "2026-12-05", to: "2026-12-04" })).toThrow());
  it("rejects nonexistent dates", () => expect(() => periodSchema.parse({ from: "2026-02-30", to: "2026-03-04" })).toThrow());
  it("excludes admin and authentication from counted pages", () => {
    expect([...PUBLIC_PATHS]).not.toContain("/admin");
    expect([...PUBLIC_PATHS]).not.toContain("/auth");
  });
  it("separates mobile from tablet and desktop", () => {
    expect(classifyAgent("iPhone Mobile Safari/16").device).toBe("mobile");
    expect(classifyAgent("iPad Safari/16").device).toBe("tablet");
    expect(classifyAgent("Windows Chrome/130").device).toBe("desktop");
  });
});