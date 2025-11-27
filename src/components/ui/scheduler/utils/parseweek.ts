import { SchedulerValues, WeekRange } from '@/interfaces/type';
import { eachDayOfInterval, format, getDay, isWithinInterval } from 'date-fns';
import { es } from 'date-fns/locale';

const DAYS: Record<number, number> = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 0: 6 };

export function parseWeek(week: WeekRange) {
  const first = format(week.start, "d 'de' MMM", { locale: es });
  const last = format(week.end, "d 'de' MMM", { locale: es });
  return `${first} - ${last}`;
}

export function getDaysInWeek(week: WeekRange) {
  const dayList = eachDayOfInterval({
    start: week.start,
    end: week.end,
  });

  return dayList.map((day) => ({
    day: format(day, 'd', { locale: es }),
    weekday: format(day, 'EEE', { locale: es }),
  }));
}

export function generateHours(start = 9, end = 22) {
  return Array.from({ length: end - start + 1 }, (_, i) => {
    const hour = start + i;
    const suffix = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour;
    return `${displayHour} ${suffix}`;
  });
}

export function getMondayIndex(date: Date): number {
  const d = getDay(date);
  return d === 0 ? 6 : d - 1; // mueve domingo al final
}

export function groupByWeekdayIndex(values: SchedulerValues[]) {
  return values.reduce(
    (acc, item) => {
      const index = getMondayIndex(item.dates.start);

      if (!acc[index]) {
        acc[index] = [];
      }

      acc[index].push(item);
      return acc;
    },
    {} as Record<number, SchedulerValues[]>,
  );
}

export function schedulerSanitizer(schedulers: SchedulerValues[], week: WeekRange) {
  const filtered = schedulers.filter((item) =>
    isWithinInterval(new Date(item.dates.start), {
      start: week.start,
      end: week.end,
    }),
  );

  return filtered.map((item) => {
    const dayIndex = DAYS[getDay(item.dates.start)];

    // Suponiendo que tus horas generadas son ["9 AM", "10 AM", ..., "10 PM"]
    const hours = generateHours();

    const startHour = format(item.dates.start, 'h a').toUpperCase();
    const endHour = format(item.dates.end, 'h a').toUpperCase();

    const startHourIndex = hours.indexOf(startHour);
    const endHourIndex = hours.indexOf(endHour);

    return {
      label: item.label,
      startHourIndex,
      endHourIndex,
      span: endHourIndex - startHourIndex,
      dayIndex,
      original: item,
    };
  });
}

export function formatRange(startAt: Date, endAt: Date) {
  // hh:mm aa → 12-hour format con AM/PM
  const start = format(startAt, 'h:mm a', { locale: es }).toUpperCase();
  const end = format(endAt, 'h:mm a', { locale: es }).toUpperCase();

  return `${start} - ${end}`;
}
