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
