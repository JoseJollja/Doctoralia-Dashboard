'use client';
import Profile from '@/components/shared/profile/Profile';
import Tree from '@/components/ui/tree/Tree';
import TreeNode from '@/components/ui/tree/TreeNode';
import { useAuth } from '@/context/AuthContext';
import { usePathname } from 'next/navigation';
import { PropsWithChildren } from 'react';

export default function LayoutProfile({ children }: PropsWithChildren) {
  const pathName = usePathname();
  const { user: data } = useAuth();

  return (
    <div className="flex h-full w-full flex-1 flex-col items-center">
      <main className="flex h-full w-full max-w-7xl flex-1 justify-center">
        <aside className="min-w-[200px] p-4">
          <Profile>{data?.user.username.split('')[0].toUpperCase()}</Profile>

          <Tree title="Especialistas">
            <TreeNode condition={pathName === '/perfil'} href="/perfil">
              Mis Citas
            </TreeNode>
            <TreeNode condition={pathName === '/perfil/especialistas'} href="/perfil/especialistas">
              Especialistas
            </TreeNode>
          </Tree>
        </aside>
        <section className="min-h-full w-full">{children}</section>
      </main>
    </div>
  );
}
