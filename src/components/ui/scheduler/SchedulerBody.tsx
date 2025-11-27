'use client';

import { Fragment, useMemo } from 'react';
import { useScheduler } from './Scheduler';
import { formatRange, generateHours, getDaysInWeek, schedulerSanitizer } from './utils/parseweek';
import { capitalizer } from '@/utils/capitalizer';

export default function SchedulerBody() {
  const { week, schedulers } = useScheduler();
  const days = useMemo(() => getDaysInWeek(week), [week]);
  const hours = generateHours();

  const currentWeekSchedulers = schedulerSanitizer(schedulers || [], week);

  return (
    <div className="relative grid h-full w-full flex-1 grid-cols-15 grid-rows-15">
      {/* Header de días */}
      <span className="border-r border-b border-slate-300"></span>
      {days.map(({ day, weekday }, index) => (
        <div
          key={index}
          className="z-10 col-span-2 border border-slate-300 bg-white p-2 leading-none"
        >
          <p className="text-sm">{capitalizer(weekday)}</p>
          <p className="text-2xl">{day}</p>
        </div>
      ))}

      {/* Celdas vacías */}
      {hours.map((hour, rowIndex) => (
        <Fragment key={rowIndex}>
          <span className="z-10 flex items-center justify-center border-r border-slate-300 bg-white">
            {hour}
          </span>

          {Array.from({ length: 7 }).map((_, colIndex) => (
            <div key={colIndex} className="col-span-2 h-full border border-slate-300" />
          ))}
        </Fragment>
      ))}

      {/* 🔵 EVENT BLOCKS */}
      {currentWeekSchedulers.map((event, idx) => (
        <div
          key={idx}
          className="absolute h-full rounded-md bg-blue-400/90 p-1 text-xs text-white"
          style={{
            gridColumnStart: 2 + event.dayIndex * 2,
            gridColumnEnd: 2 + event.dayIndex * 2 + 3, // <-- AQUI SE ARREGLA
            gridRowStart: 2 + event.startHourIndex,
            gridRowEnd: 2 + event.startHourIndex + event.span + 1,
          }}
        >
          <p className="font-semibold">{event.label}</p>
          <p className="text-[10px] opacity-80">
            {formatRange(event.original.dates.start, event.original.dates.end)}
          </p>
        </div>
      ))}
    </div>
  );
}
