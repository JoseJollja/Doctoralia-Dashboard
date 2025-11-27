'use client';
import { SchedulerValues, WeekRange } from '@/interfaces/type';
import { createContext, useContext, useState } from 'react';
import SchedulerHeader from './SchedulerHeader';
import SchedulerBody from './SchedulerBody';
import { endOfWeek, startOfWeek } from 'date-fns';

interface SchedulerProvideProps {
  week: WeekRange;
  setWeek: (week: WeekRange) => void;
  schedulers?: SchedulerValues[];
}

const SchedulerContext = createContext<SchedulerProvideProps | undefined>(undefined);

export default function Scheduler({ schedulers }: { schedulers?: SchedulerValues[] }) {
  const [week, setWeek] = useState<WeekRange>(() => ({
    start: startOfWeek(new Date(), { weekStartsOn: 1 }),
    end: endOfWeek(new Date(), { weekStartsOn: 1 }),
  }));

  return (
    <SchedulerContext value={{ week, setWeek, schedulers }}>
      <div className="flex h-full w-full flex-col bg-white">
        <SchedulerHeader />
        <SchedulerBody />
      </div>
    </SchedulerContext>
  );
}

export function useScheduler() {
  const context = useContext(SchedulerContext);
  if (!context) {
    throw new Error('useScheduler must be used within a SchedulerProvider');
  }

  return context;
}
