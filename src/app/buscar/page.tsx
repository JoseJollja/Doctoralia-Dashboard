import CardDoctor from '@/components/ui/card-doctor/CardDoctor';
import { DoctorResponse } from '@/interfaces/response.interface';
import { fetcher } from '@/libs/fetch';
import { redirect } from 'next/navigation';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const specialty = params.specialty;
  const location = params.location;

  if (!specialty || !location) {
    redirect('/');
  }

  const findedSpecialty = await fetcher<DoctorResponse[]>(
    `/doctors/search?specialty=${specialty}&city=${location}`,
  );

  return (
    <main className="flex h-full w-full flex-col items-center justify-center p-2">
      <nav className="flex w-full max-w-7xl flex-col gap-0.5">
        <h1 className="text-lg font-semibold">
          {specialty}, {location}
        </h1>
        <p className="text-sm">Reserva por internet; nunca pagaras de más.</p>
      </nav>

      <section className="mt-2 flex w-full max-w-7xl flex-col gap-y-2">
        {findedSpecialty?.payload.body.data.map((doctor) => (
          <CardDoctor key={doctor.id} doctor={doctor} />
        ))}
      </section>
    </main>
  );
}
