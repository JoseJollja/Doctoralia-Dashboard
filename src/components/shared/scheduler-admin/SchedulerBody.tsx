'use client';

import { Fragment } from 'react';
import { capitalizer } from '@/utils/capitalizer';
import { useScheduler } from './SchedulerAdmin';
import { generateHours, getDoctors, schedulerDoctorsSanitizer } from './utils/utils';
import { formatRange } from '@/components/ui/scheduler/utils/parseweek';

export default function SchedulerBody() {
  const { schedulers } = useScheduler();
  const doctors = getDoctors(schedulers || []);
  const hours = generateHours();

  // const currentWeekSchedulers = schedulerSanitizer(schedulers || [], doctors);

  const currentWeekSchedulers = schedulerDoctorsSanitizer(doctors);

  // console.log('Current Week Schedulers:', currentWeekSchedulers);
  return (
    <div className="relative grid h-full w-full flex-1 grid-cols-15 grid-rows-15">
      {/* Header de días */}
      <span className="border-r border-b border-slate-300"></span>
      {doctors.map((doctor, index) => {
        if (!doctor || Object.keys(doctor).length === 0) {
          return (
            <div
              key={index}
              className="z-10 col-span-2 border border-slate-300 bg-white p-2 leading-none"
            />
          );
        }

        const doctorId = Object.keys(doctor)[0];
        const doctorData = doctor[doctorId];

        const doctorName = (doctorData?.name || '').trim() || 'John Doe';
        const hasDrPrefix = doctorName.toLowerCase().startsWith('dr.');
        
        const nameToDisplay = hasDrPrefix
          ? doctorName
          : `Dr. ${doctorName}`;
        const formattedName = nameToDisplay.split(' ').map(capitalizer).join(' ');

        return (
          <div
            key={index}
            className="z-10 col-span-2 border border-slate-300 bg-white p-2 leading-none"
          >
            <p className="text-sm">{formattedName}</p>
          </div>
        );
      })}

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

      {currentWeekSchedulers.map((event) =>
        event.map((ap, apIdx) => {
          const columnStart = 2 + ap?.doctorIndex * 2;
          const columnEnd = columnStart + 2; // Cada doctor ocupa exactamente 2 columnas

          return (
            <div
              key={apIdx}
              className="absolute rounded-md bg-blue-400/90 p-1 text-xs text-white"
              style={{
                gridColumnStart: columnStart,
                gridColumnEnd: columnEnd,
                gridRowStart: 2 + ap?.startHourIndex,
                gridRowEnd: 2 + ap?.startHourIndex + ap?.span + 1,
                margin: '2px',
                width: 'calc(100% - 4px)',
                height: 'calc(100% - 4px)',
              }}
            >
              <p className="font-semibold">{ap.label}</p>
              <p className="text-[10px] opacity-80">
                {formatRange(
                  new Date(ap.original.startAt.replace(/Z$/, '')),
                  new Date(ap.original.endAt.replace(/Z$/, '')),
                )}
              </p>
            </div>
          );
        }),
      )}
    </div>
  );
}
