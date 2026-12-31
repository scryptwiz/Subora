export const REMINDER_OFFSET_OPTIONS = [
  { value: 0, shortLabel: "Same day", label: "Same day" },
  { value: 1, shortLabel: "1 day", label: "1 day before" },
  { value: 2, shortLabel: "2 days", label: "2 days before" },
  { value: 3, shortLabel: "3 days", label: "3 days before" },
  { value: 5, shortLabel: "5 days", label: "5 days before" },
  { value: 7, shortLabel: "7 days", label: "7 days before" },
  { value: 14, shortLabel: "14 days", label: "14 days before" },
] as const;

export const MAX_REMINDER_OFFSETS = 3;

export function sameReminderOffsets(a: number[], b: number[]): boolean {
  const left = [...new Set(a)].sort((x, y) => x - y);
  const right = [...new Set(b)].sort((x, y) => x - y);
  return (
    left.length === right.length && left.every((value, i) => value === right[i])
  );
}

export function toggleReminderOffset(
  current: number[],
  offset: number,
): number[] {
  if (current.includes(offset)) {
    if (current.length <= 1) return current;
    return current.filter((value) => value !== offset);
  }
  if (current.length >= MAX_REMINDER_OFFSETS) return current;
  return [...current, offset];
}
