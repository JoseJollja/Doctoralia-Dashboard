import { set, startOfDay } from 'date-fns';

export function getTodayRange() {
  const start = startOfDay(new Date());
  const end = set(new Date(), { hours: 23, minutes: 0, seconds: 0, milliseconds: 0 });

  return { start, end };
}

export function getRangeForDate(date: Date) {
  const start = startOfDay(date);
  const end = set(date, { hours: 23, minutes: 0, seconds: 0, milliseconds: 0 });

  return { start, end };
}
