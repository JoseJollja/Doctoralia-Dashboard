'use client';
import Profile from '@/components/shared/profile/Profile';
import Tree from '@/components/ui/tree/Tree';
import TreeNode from '@/components/ui/tree/TreeNode';
import { usePathname } from 'next/navigation';
import { PropsWithChildren } from 'react';

export default function LayoutProfile({ children }: PropsWithChildren) {
  const pathName = usePathname();

  return (
    <div className="flex h-full w-full flex-1 flex-col items-center">
      <main className="flex h-full w-full max-w-7xl flex-1 justify-center">
        <aside className="min-w-[200px] p-4">
          <Profile>U</Profile>

          <Tree title="Especialistas">
            <TreeNode condition={pathName === '/perfil'} href="/perfil">
              Mis Citas
            </TreeNode>
            <TreeNode condition={pathName === '/perfil/especialistas'} href="/perfil/especialistas">
              Especialistas
            </TreeNode>
          </Tree>
        </aside>
        <section className="h-full w-full">{children}</section>
      </main>
    </div>
  );
}
