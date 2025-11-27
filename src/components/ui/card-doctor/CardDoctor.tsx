'use client';

import { DoctorResponse } from '@/interfaces/response.interface';
import Image from 'next/image';
import Star from '../star/Star';
import Tabs from '../tab/Tabs';
import TabHeader from '../tab/TabHeader';
import TabButton from '../tab/TabButton';
import TabSection from '../tab/TabSection';
import { IoLocationSharp } from 'react-icons/io5';
import { PiStethoscope } from 'react-icons/pi';
import { sanitizeDate } from '@/utils/sanitizerDates';
import { useMemo, useState } from 'react';
import { modalityEnum } from '@/enum/modality.enum';
import { capitalizer } from '@/utils/capitalizer';
import cx from '@/libs/cx';
import { LuChevronRight } from 'react-icons/lu';

interface CardDoctorProps {
  doctor: DoctorResponse;
}

export default function CardDoctor({ doctor }: CardDoctorProps) {
  const [modality, setModality] = useState(modalityEnum.PRESENTIAL);
  const [currentSlice, setCurrentSlice] = useState(0);
  const dates = useMemo(
    () => sanitizeDate(doctor.availability, modality),
    [doctor.availability, modality],
  );

  const maxSlice = useMemo(() => {
    return dates.length - 4;
  }, [dates.length]);

  return (
    <article className="flex min-h-[349px] w-full max-w-5xl rounded bg-white">
      <div className="flex min-h-full w-1/2 flex-col border-r border-slate-300 p-5">
        <header className="flex gap-2">
          <Image
            src={doctor.sourceProfileUrl}
            alt={doctor.fullName}
            width={80}
            height={80}
            className="size-20 rounded-full object-cover"
            loading="eager"
          />
          <span className="flex flex-col">
            <h2 className="text-lg font-semibold">{doctor.fullName}</h2>
            <p className="text-sm text-slate-500">{doctor.specialty}</p>
            <Star rating={doctor.rating} reviewCount={doctor.reviewCount} />
          </span>
        </header>
        <Tabs className="mt-4">
          <TabHeader>
            <TabButton className="max-w-28" onClick={() => setModality(modalityEnum.PRESENTIAL)}>
              Direccion
            </TabButton>
            <TabButton className="max-w-28" onClick={() => setModality(modalityEnum.ONLINE)}>
              Online
            </TabButton>
          </TabHeader>
          <TabSection>
            <div className="flex flex-col gap-2 py-2">
              <span className="flex items-center gap-2">
                <IoLocationSharp />
                {doctor.address}
              </span>
              <div className="flex flex-col gap-0.5">
                {doctor.treatments.map((t) => (
                  <div className="flex items-center justify-between" key={t.id}>
                    <span className="flex items-center gap-2">
                      <PiStethoscope />
                      {t.name}
                    </span>
                    <p className="font-semibold">desde S/.{t.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </TabSection>
        </Tabs>
      </div>
      <div className="relative grid w-1/2 grid-cols-4 gap-2 px-[30px] py-3">
        {currentSlice > 0 && (
          <button
            className="absolute top-3 left-2 flex size-8 items-center justify-center rounded-full bg-blue-100 text-blue-500"
            onClick={() => {
              setCurrentSlice((prev) => Math.max(prev - 4, 0));
            }}
          >
            <LuChevronRight className="size-5 rotate-180" />
          </button>
        )}

        {dates.slice(currentSlice, currentSlice + 4).map((date) => (
          <div key={date.date} className="flex flex-col gap-2">
            <span className="flex w-full flex-col items-center">
              <p className="font-semibold">{capitalizer(date.day)}</p>
              <p>{date.date}</p>
            </span>
            <section className="flex w-full flex-col gap-2">
              {date.hours.map((hour, idx) => (
                <span
                  key={idx}
                  className={cx(
                    'rounded px-2 py-1 text-center text-xl text-slate-400',
                    hour != '-' &&
                      'cursor-pointer bg-blue-100 text-sm text-blue-500 hover:border hover:border-blue-500',
                  )}
                >
                  {hour}
                </span>
              ))}
            </section>
          </div>
        ))}

        {currentSlice < maxSlice && (
          <button
            className="absolute top-3 right-2 flex size-8 items-center justify-center rounded-full bg-blue-100 text-blue-500"
            onClick={() => {
              setCurrentSlice((prev) => Math.min(prev + 4, maxSlice));
            }}
          >
            <LuChevronRight className="size-5" />
          </button>
        )}
      </div>
    </article>
  );
}
