'use client';
import HeroIcon from '@/assets/icons/HeroIcon';
import Select from '@/components/ui/select/Select';
import { LuBriefcase } from 'react-icons/lu';
import { useSearch } from '../hook/useSearch';

interface HeroProps {
  specialtyData: string[];
  locationData: string[];
}

export default function Hero({ specialtyData, locationData }: HeroProps) {
  const { setValue, handleSubmit, findedSpecialty, findedDistrict, onSubmit } = useSearch(
    specialtyData,
    locationData,
  );

  return (
    <section className="bg-primary relative flex min-h-[520px] w-full items-center justify-center text-white">
      <HeroIcon className="absolute top-0 right-0 h-full max-h-full" />
      <form onSubmit={handleSubmit(onSubmit)} className="z-10 flex w-full max-w-7xl flex-col gap-2">
        <h1 className="text-3xl font-semibold">Encuentra tu especialista y agenda tu cita</h1>
        <p className="text-xl font-semibold text-slate-200">
          2900 profesionales están disponibles para atenderte
        </p>
        <div className="flex w-full max-w-3/4 flex-col gap-2 rounded bg-black/10 p-2">
          <div className="flex w-full items-center gap-2">
            <Select
              options={specialtyData.map((e) => ({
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
              options={locationData.map((e) => ({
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

            <button className="flex h-full min-h-[55px] items-center gap-2 rounded-lg bg-blue-600 px-12">
              Buscar
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
