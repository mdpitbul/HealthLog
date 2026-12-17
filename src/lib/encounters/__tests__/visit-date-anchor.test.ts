import { describe, expect, it } from "vitest";
import { userDayKey } from "@/lib/tz/format";
import { visitDateAnchor } from "../visit-date-anchor";

describe("document visit date anchor", () => {
  it.each(["2026-12-17T09:40:44.000Z", "2026-12-17T16:30:00.000Z"])(
    "files today's completed visit in the past at %s",
    (instant) => {
      const now = new Date(instant);
      const anchor = visitDateAnchor("2026-12-17", "Europe/Kyiv", now);
      expect(anchor.getTime()).toBe(now.getTime() - 1000);
      expect(userDayKey(anchor, "Europe/Kyiv")).toBe("2026-12-17");
      expect(now.toISOString()).toBe(instant);
    },
  );
  it("uses the profile's today even when UTC is still yesterday", () => {
    const now = new Date("2026-12-17T15:30:00.000Z");
    const anchor = visitDateAnchor("2026-12-18", "Asia/Tokyo", now);
    expect(anchor.getTime()).toBe(now.getTime() - 1000);
    expect(userDayKey(anchor, "Asia/Tokyo")).toBe("2026-12-18");
  });
  it("does not move a date-only visit to yesterday just after midnight", () => {
    const now = new Date("2026-12-16T22:00:00.500Z");
    const anchor = visitDateAnchor("2026-12-17", "Europe/Kyiv", now);
    expect(anchor.getTime()).toBeLessThanOrEqual(now.getTime());
    expect(userDayKey(anchor, "Europe/Kyiv")).toBe("2026-12-17");
  });
  it("keeps local noon for an older date, with that date's DST offset", () => {
    expect(
      visitDateAnchor(
        "2026-07-01",
        "Europe/Kyiv",
        new Date("2026-12-17T09:00Z"),
      ).toISOString(),
    ).toBe("2026-07-01T09:00:00.000Z");
  });
  it("keeps the existing anchor for a future date", () => {
    expect(
      visitDateAnchor(
        "2026-12-18",
        "Europe/Kyiv",
        new Date("2026-12-17T09:00Z"),
      ).toISOString(),
    ).toBe("2026-12-18T10:00:00.000Z");
  });
});
