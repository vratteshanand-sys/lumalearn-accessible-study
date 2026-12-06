// Local calendar dates avoid UTC day shifts and daylight-saving-length days.
export function localDay(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function previousDay(day: string): string {
  const [year, month, date] = day.split('-').map(Number);
  return localDay(new Date(year, month - 1, date - 1, 12));
}

export function validActivityDays(value: unknown, today = localDay()): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((day): day is string => {
    if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day) || day > today) return false;
    const [year, month, date] = day.split('-').map(Number);
    return localDay(new Date(year, month - 1, date, 12)) === day;
  }))].sort();
}

export function currentStreak(days: string[], today = localDay()): number {
  const active = new Set(days);
  let day = active.has(today) ? today : previousDay(today);
  let streak = 0;
  while (active.has(day)) { streak++; day = previousDay(day); }
  return streak;
}

export function recentActivity(days: string[], now = new Date()) {
  const active = new Set(days);
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + index, 12);
    const day = localDay(date);
    return { day, label: date.toLocaleDateString('en', { weekday: 'short' }), active: active.has(day) };
  });
}

export function remainingSeconds(deadline: number, now: number): number {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}
