'use client';
import { useAuth } from '@/context/AuthContext';
import { useClose } from '@/hooks/useClose';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';
import { LuChevronDown } from 'react-icons/lu';

export default function HeaderProfile() {
  const { user, logout } = useAuth();

  const [isOpen, setIsOpen] = useState(false);
  const ref = useClose<HTMLLIElement>({
    closeFunction: () => setIsOpen(false),
  });

  return (
    <li className="relative flex items-center gap-x-2" ref={ref}>
      {!user ? (
        <Link href="/auth/login">Iniciar sesión</Link>
      ) : (
        <span className="flex cursor-pointer items-center gap-2" onClick={() => setIsOpen(!isOpen)}>
          Mi Cuenta
          <LuChevronDown />
        </span>
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className="absolute top-full z-20 flex min-w-min translate-y-2 flex-col overflow-hidden rounded-xl border border-slate-300 bg-white text-nowrap text-black"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <li className="border-b border-slate-300 p-2 hover:bg-slate-100">
              <Link href="/perfil">Perfil</Link>
            </li>

            <li className="border-b border-slate-300 p-2 hover:bg-slate-100" onClick={logout}>
              <button>Cerrar sesión</button>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}
