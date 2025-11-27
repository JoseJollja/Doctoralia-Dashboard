import LogoIcon from '@/assets/icons/LogoIcon';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-primary flex w-full items-center justify-center gap-5 py-3 text-white">
      <LogoIcon className="h-[30px] w-[235px]" />
      <ul className="flex items-center gap-2">
        <li>
          <Link href="#">¿Cómo protegemos los datos?</Link>
        </li>
        <li>
          <Link href="#">Pregunta al Experto</Link>
        </li>
        <li>
          <Link href="#">Registrate gratis</Link>
        </li>
        <li>
          <Link href="#">Iniciar sesión</Link>
        </li>
      </ul>
    </header>
  );
}
