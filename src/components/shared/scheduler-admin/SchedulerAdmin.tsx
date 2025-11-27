'use client';
import { createContext, useContext } from 'react';
import SchedulerHeader from './SchedulerHeader';
import SchedulerBody from './SchedulerBody';
import { AppointmentResponse } from '@/interfaces/response.interface';

interface SchedulerProvideProps {
  defaultDate: Date;
  onChangeDate?: (date: Date) => void;
  schedulers?: AppointmentResponse[];
}

const SchedulerContext = createContext<SchedulerProvideProps | undefined>(undefined);

interface SchedulerAdminProps {
  schedulers?: AppointmentResponse[];
  onChangeDate?: (date: Date) => void;
  defaultDate: Date;
}

export default function SchedulerAdmin({
  schedulers,
  defaultDate,
  onChangeDate,
}: SchedulerAdminProps) {
  return (
    <SchedulerContext value={{ defaultDate, onChangeDate, schedulers }}>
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
