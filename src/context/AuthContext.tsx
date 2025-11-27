'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useMutation } from '@/hooks/useMutation';
import { toast } from 'sonner';
import Cookie from 'js-cookie';
import { AuthResponse } from '@/interfaces/auth.interface';
import { AuthSchemaType } from '@/modules/auth/schemas/login.schema';
import { useRouter } from 'next/navigation';
import { ApiResponse } from '@/interfaces/api.interface';
import instance from '@/libs/axios';

interface AuthContextProps {
  user?: AuthResponse;
  token: string;
  // register: (data: RegisterSchemaType) => void;
  // isLoadRegister: boolean;
  logout: () => void;
  setUser: (user: AuthResponse) => void;
  setToken: (token: string) => void;
  login: (data: AuthSchemaType) => void;
  isLoadLogin: boolean;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);
export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser, deleteUser] = useLocalStorage<AuthResponse | undefined>('user', undefined);
  const [token, setToken] = useState<string>(() => user?.access_token || '');
  const router = useRouter();

  useEffect(() => {
    if (user) {
      Cookie.set('token', user.access_token);
    }
  }, [user]);

  // const { mutate: register, isLoading: isLoadRegister } = useMutation<
  //   ResponseApi<ResponseAuth>,
  //   RegisterSchemaType
  // >({
  //   mutationFn: async (data) => {
  //     return authService.registerUser(data);
  //   },
  //   onSuccess: ({ data }) => {
  //     setUser(data);
  //     setToken(data.token);
  //     Cookie.set('token', data.token);
  //     toast.success('Registro Exitoso');
  //     router.push('/');
  //   },
  //   onError: () => {
  //     toast.error(locale === 'es' ? 'Error en el registro' : 'Registration Error');
  //   },
  // });

  const { mutate: login, isLoading: isLoadLogin } = useMutation<
    ApiResponse<AuthResponse>,
    AuthSchemaType
  >({
    mutationFn: async (data) => {
      const res = await instance.post('/auth/login', data);
      return res.data as ApiResponse<AuthResponse>;
    },
    onSuccess: ({
      payload: {
        body: { data },
      },
    }) => {
      setUser(data);
      setToken(data.access_token);
      Cookie.set('token', data.access_token);
      toast.success('Inicio de sesión exitoso');
      router.push('/');
    },
  });

  const logout = () => {
    deleteUser();
    setToken('');
    Cookie.remove('token');
    router.push('/');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        // register,
        // isLoadRegister,
        logout,
        setUser,
        setToken,
        login,
        isLoadLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
