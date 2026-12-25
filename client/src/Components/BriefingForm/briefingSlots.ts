/**
 * Helpers for the "Book a 30-min briefing" slot picker.
 * Everything is computed in the visitor's own time zone; the chosen slot is
 * sent to the backend as an ISO/UTC string plus the visitor's IANA tz name.
 */

export const BRIEFING_ACTION = 'Book a 30-min briefing';

export const ROLE_OPTIONS = ['CEO', 'CRO / VP Sales', 'CFO', 'CIO / IT', 'CMO / Marketing', 'Other'];
export const SKU_RANGE_OPTIONS = ['1–100', '100–400', '400–1,000', '1,000+', 'Not sure yet'];

/** Length of one briefing, in minutes. Slots are spaced by this, so briefings never overlap. */
export const BRIEFING_MINUTES = 30;

/**
 * Days that can never be booked, in any year, as "MM-DD" (the visitor's local date).
 * The server keeps the same list in server/src/blockedDates.ts: add new holidays to both.
 */
export const BLOCKED_DATES: { monthDay: string; name: string }[] = [
  { monthDay: '12-25', name: 'Christmas Day' },
  { monthDay: '01-01', name: "New Year's Day" },
];

/** Slots offered each weekday, in the visitor's local time (24h "HH:mm"). 9:00–16:30, one per briefing length. */
export const TIME_SLOTS: string[] = Array.from({ length: (8 * 60) / BRIEFING_MINUTES }, (_, i) => {
  const minutes = 9 * 60 + i * BRIEFING_MINUTES;
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
});
export const DEFAULT_TIME = '10:00';

const isWeekday = (d: Date) => d.getDay() !== 0 && d.getDay() !== 6;

/** yyyy-mm-dd for a local date (no UTC shift). */
export const toDateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** True when the local date is on BLOCKED_DATES (Dec 25, Jan 1). */
export const isBlockedDate = (d: Date) => BLOCKED_DATES.some((b) => b.monthDay === toDateKey(d).slice(5));

/**
 * The next `count` bookable weekdays (Mon–Fri, not on BLOCKED_DATES), starting after `from`.
 * A blocked day is skipped and the next weekday takes its place, so there are always `count` options.
 */
export function nextBusinessDays(count: number, from: Date = new Date()): Date[] {
  const days: Date[] = [];
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    if (isWeekday(d) && !isBlockedDate(d)) days.push(new Date(d));
  }
  return days;
}

/** Local date key + "HH:mm" → Date in the visitor's time zone. */
export function slotToDate(dateKey: string, time: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  const [hh, mm] = time.split(':').map(Number);
  return new Date(y, m - 1, d, hh, mm, 0, 0);
}

export function visitorTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

/** e.g. "EST" / "GMT+5:30" for the label next to the picker. */
export function timeZoneAbbr(tz: string, at: Date = new Date()): string {
  try {
    const part = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'short' })
      .formatToParts(at)
      .find((p) => p.type === 'timeZoneName');
    return part?.value ?? '';
  } catch {
    return '';
  }
}

export const formatDayChip = (d: Date) => ({
  weekday: d.toLocaleDateString('en-US', { weekday: 'short' }),
  day: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
});

export const formatTimeChip = (time: string) =>
  slotToDate('2000-01-03', time).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

export const formatSlotLong = (d: Date) =>
  d.toLocaleString('en-US', { weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' });

const PERSONAL_EMAIL = /@(gmail|googlemail|yahoo|ymail|hotmail)\.[a-z.]+$/i;
export const isPersonalEmail = (email: string) => PERSONAL_EMAIL.test(email.trim());
