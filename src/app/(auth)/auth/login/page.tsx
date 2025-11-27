'use client';

import Button from '@/components/ui/button/Button';
import Input from '@/components/ui/input/Input';
import Load from '@/components/ui/load/Load';
import { useAuth } from '@/context/AuthContext';
import { AuthSchema, AuthSchemaType } from '@/modules/auth/schemas/login.schema';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';

export default function LoginPage() {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm({
    resolver: zodResolver(AuthSchema),
  });
  const { login, isLoadLogin } = useAuth();

  const onSubmit = (data: AuthSchemaType) => {
    login(data);
  };

  return (
    <main className="flex h-full w-full flex-col items-center justify-center py-5">
      <Load isLoading={isLoadLogin} />

      <form className="flex w-full max-w-3xl flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-2xl font-semibold">Accede a tu cuenta</h1>

        <Input
          placeholder="Nombre de Usuario"
          {...register('username')}
          errors={errors.username?.message}
        />
        <Input
          placeholder="Contraseña"
          type="password"
          {...register('password')}
          errors={errors.password?.message}
        />
        <Button>Iniciar sesión</Button>
        <Link href="#" className="text-center text-blue-600">
          Olvidaste tu contraseña? Recupérala aquí
        </Link>

        <span className="w-full border-t border-slate-300 py-4 text-center">
          ¿No tienes una cuenta?
          <Link href="#" className="border-blue-600 text-center text-blue-600 hover:border-b">
            {' '}
            Regístrate aquí
          </Link>
        </span>
      </form>
    </main>
  );
}
