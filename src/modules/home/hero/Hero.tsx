'use client';
import HeroIcon from '@/assets/icons/HeroIcon';
import Badge from '@/components/ui/badge/Badge';
import cx from '@/libs/cx';
import { HeroSchema } from '@/modules/schemas/HeroSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { RiHotelLine } from 'react-icons/ri';

export default function Hero() {
  const { control, setValue } = useForm({
    resolver: zodResolver(HeroSchema),
    defaultValues: {
      type: 'in-person',
    },
  });

  const type = useWatch({
    control,
    name: 'type',
  });

  return (
    <section className="bg-primary relative flex min-h-[520px] w-full items-center justify-center text-white">
      <HeroIcon className="absolute top-0 right-0" />
      <form className="z-10 flex w-full max-w-7xl flex-col gap-2">
        <h1 className="text-3xl font-semibold">Encuentra tu especialista y agenda tu cita</h1>
        <p className="text-xl font-semibold text-slate-200">
          2900 profesionales están disponibles para atenderte
        </p>
        <div className="flex w-full max-w-3/4 flex-col rounded bg-black/10 p-2">
          <div className="flex items-center gap-1">
            <Badge className={cx('cursor-pointer', type === 'in-person' && 'bg-white text-black')}>
              <RiHotelLine className={cx('size-5', type === 'in-person' && 'text-blue-700')} />
              Vista Presencial
            </Badge>
          </div>
        </div>
      </form>
    </section>
  );
}
