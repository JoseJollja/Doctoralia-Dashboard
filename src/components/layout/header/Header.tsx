import LogoIcon from '@/assets/icons/LogoIcon';
import HeaderProfile from '@/components/shared/profile/HeaderProfile';
import Search from '@/components/shared/search/Search';
import { fetcher } from '@/libs/fetch';
import { getPath } from '@/libs/getPath';
import Link from 'next/link';

export default async function Header() {
  const path = await getPath();

  const specialtyData =
    (path === '/buscar' && (await fetcher<string[]>('/doctors/specialties/list'))) || null;
  const locationData =
    (path === '/buscar' && (await fetcher<string[]>('/doctors/cities/list'))) || null;

  return (
    <header className="bg-primary flex w-full items-center justify-center gap-5 py-3 text-white">
      <div className="flex w-full max-w-7xl items-center justify-between">
        <div className="flex items-center gap-1">
          <Link href="/">
            <LogoIcon className="h-[30px] w-[235px]" />
          </Link>
          <Search
            specialtyData={specialtyData?.payload?.body.data}
            locationData={locationData?.payload?.body.data}
          />
        </div>
        <ul className="flex items-center gap-3">
          <HeaderProfile />
        </ul>
      </div>
    </header>
  );
}
