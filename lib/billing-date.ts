/**
 * Convert a calendar date to a stable ISO timestamp anchored at noon UTC.
 * Anchoring at noon UTC keeps the calendar day intact across timezones,
 * so a "May 10" pick stays "May 10" wherever it's read.
 */
export function dateToBillingIso(date: Date): string {
  const utcNoon = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0, 0),
  );
  return utcNoon.toISOString();
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** Clamps to the month's last day, so Jan 31 plus one month is Feb 28. */
function addMonths(date: Date, months: number): Date {
  const year = date.getFullYear();
  const month = date.getMonth() + months;
  const lastDay = new Date(year, month + 1, 0).getDate();
  return new Date(year, month, Math.min(date.getDate(), lastDay));
}

export function isPastDate(date: Date, now: Date = new Date()): boolean {
  return startOfDay(date) < startOfDay(now);
}

/** The first renewal on or after today, counting whole cycles from `date`. */
export function nextRenewalDate(
  date: Date,
  billingCycle: "month" | "year",
  now: Date = new Date(),
): Date {
  const start = startOfDay(date);
  const step = billingCycle === "year" ? 12 : 1;
  let months = 0;
  while (isPastDate(addMonths(start, months), now)) months += step;
  return addMonths(start, months);
}

/** Same as `nextRenewalDate` for stored dates. Upcoming dates are unchanged. */
export function nextRenewalIso(
  iso: string,
  billingCycle: "month" | "year",
  now: Date = new Date(),
): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime()) || !isPastDate(date, now)) return iso;
  return dateToBillingIso(nextRenewalDate(date, billingCycle, now));
}

export function transactionDateToNextRenewalIso(
  transactionDate: string | undefined,
  billingCycle: "month" | "year" = "month",
): string {
  const parsed = transactionDate ? new Date(transactionDate) : new Date();
  if (Number.isNaN(parsed.getTime())) return dateToBillingIso(new Date());
  return dateToBillingIso(nextRenewalDate(parsed, billingCycle));
}

/** Friendly label for a calendar date (uses local timezone). */
export function formatBillingDate(date: Date): string {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);

  const oneDay = 1000 * 60 * 60 * 24;
  const diff = Math.round((target.getTime() - today.getTime()) / oneDay);

  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff === -1) return "Yesterday";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: target.getFullYear() === today.getFullYear() ? undefined : "numeric",
  }).format(date);
}
