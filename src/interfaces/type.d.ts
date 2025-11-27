import { ReactNode } from 'react';

interface ValueProps {
  value: string;
  label: string;
  component?: (label: string) => ReactNode;
}

interface SanitizerDates {
  day: string;
  date: string;
  hours: string[];
}

interface WeekRange {
  start: Date;
  end: Date;
}

interface SchedulerValues {
  label: string;
  dates: WeekRange;
}
