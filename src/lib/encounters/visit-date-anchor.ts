import { userDayKey } from "@/lib/tz/format";
import { zonedWallClockToUtc } from "@/lib/tz/wall-clock";

/** A date-only anchor, never a claim about the visit's actual time of day. */
export function visitDateAnchor(
  date: string,
  timezone: string,
  now = new Date(),
): Date {
  if (date === userDayKey(now, timezone)) {
    const beforeNow = new Date(now.getTime() - 1000);
    // During the first second of the local day, stay on the stated date.
    return userDayKey(beforeNow, timezone) === date
      ? beforeNow
      : new Date(now.getTime());
  }
  return zonedWallClockToUtc(
    {
      year: Number(date.slice(0, 4)),
      month: Number(date.slice(5, 7)),
      day: Number(date.slice(8, 10)),
      hour: 12,
      minute: 0,
    },
    timezone,
  );
}
