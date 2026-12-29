/**
 * Days that can never be booked for a demo session, in any year, as "MM-DD".
 * Same list as BLOCKED_DATES in client/src/Components/BriefingForm/briefingSlots.ts:
 * add new holidays to both.
 */
export const BLOCKED_DATES: { monthDay: string; name: string }[] = [
  { monthDay: "12-25", name: "Christmas Day" },
  { monthDay: "01-01", name: "New Year's Day" },
];

/** The booking form sends the visitor's local date as "dd/mm/yyyy". True if that day is blocked. */
export function isBlockedBookingDate(date: unknown): boolean {
  const m = String(date ?? "").trim().match(/^(\d{1,2})\/(\d{1,2})\/\d{4}$/);
  if (!m) return false;
  const monthDay = `${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  return BLOCKED_DATES.some((b) => b.monthDay === monthDay);
}
