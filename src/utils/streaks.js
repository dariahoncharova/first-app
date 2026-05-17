export function getTodayString() {
  return new Date().toISOString().slice(0, 10);
}

export function isCompletedToday(habit) {
  return habit.completions.includes(getTodayString());
}

export function calculateStreak(habit) {
  const set = new Set(habit.completions);
  const today = getTodayString();
  let cursor = set.has(today) ? today : subtractDay(today);
  if (!set.has(cursor)) return 0;
  let count = 0;
  while (set.has(cursor)) {
    count++;
    cursor = subtractDay(cursor);
  }
  return count;
}

function subtractDay(dateStr) {
  const d = new Date(dateStr);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}
