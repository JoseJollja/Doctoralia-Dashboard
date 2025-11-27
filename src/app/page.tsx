import { fetcher } from '@/libs/fetch';
import Hero from '@/modules/home/hero/Hero';
import { redirect } from 'next/navigation';

export default async function Home() {
  const specialtyData = await fetcher<string[]>('/doctors/specialties/list');
  const locationData = await fetcher<string[]>('/doctors/cities/list');

  if (!specialtyData || !locationData) {
    redirect('/error');
  }

  return (
    <main className="h-full w-full">
      <Hero
        specialtyData={specialtyData.payload.body.data}
        locationData={locationData.payload.body.data}
      />
    </main>
  );
}
