'use client';
import Select from '@/components/ui/select/Select';
import { useSearch } from '@/modules/home/hook/useSearch';
import { usePathname, useSearchParams } from 'next/navigation';
import { BiSearch } from 'react-icons/bi';
import { LuBriefcase } from 'react-icons/lu';

export default function Search({
  specialtyData,
  locationData,
}: {
  specialtyData?: string[];
  locationData?: string[];
}) {
  const path = usePathname();
  const searchParams = useSearchParams();
  const specialty = searchParams.get('specialty');
  const location = searchParams.get('location');

  const { findedDistrict, findedSpecialty, handleSubmit, onSubmit, setValue } = useSearch(
    specialtyData,
    locationData,
    { specialty: specialty || '', location: location || '' },
  );
  return (
    path === '/buscar' && (
      <div className="flex items-center gap-2">
        <Select
          className={{
            container: 'min-h-min w-max',
          }}
          options={specialtyData?.map((e) => ({
            label: e,
            value: e,
            component: (label) => (
              <div className="flex w-full items-center justify-between text-slate-500">
                <span className="flex items-center gap-2">
                  <p className="flex size-8 items-center justify-center rounded-full bg-blue-500">
                    <LuBriefcase className="size-4 text-white" />
                  </p>
                  {label}
                </span>

                <p>Especialidad</p>
              </div>
            ),
          }))}
          placeholder="Seleccione una especialidad"
          onSelect={({ value }) => {
            setValue('specialty', value);
          }}
          selected={
            findedSpecialty
              ? {
                  label: findedSpecialty,
                  value: findedSpecialty,
                }
              : undefined
          }
        />

        <Select
          className={{
            container: 'min-h-min w-max',
          }}
          options={locationData?.map((e) => ({
            label: e,
            value: e,
          }))}
          placeholder="Seleccione un distrito"
          onSelect={({ value }) => {
            setValue('location', value);
          }}
          selected={
            findedDistrict
              ? {
                  label: findedDistrict,
                  value: findedDistrict,
                }
              : undefined
          }
        />

        <button
          className="bg-primary-dark flex h-full min-h-10 max-w-max items-center gap-2 rounded-lg px-2"
          onClick={handleSubmit(onSubmit)}
        >
          <BiSearch className="size-5 text-white" />
        </button>
      </div>
    )
  );
}
