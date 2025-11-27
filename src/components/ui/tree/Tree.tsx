import cx from '@/libs/cx';
import { PropsWithChildren } from 'react';

interface TreeProps {
  title: string;
  className?: {
    container?: string;
    title?: string;
    list?: string;
  };
}

export default function Tree({ title, children, className }: PropsWithChildren<TreeProps>) {
  return (
    <div
      className={cx(
        'flex w-full flex-col gap-1 border-b border-slate-300 pt-2 pb-4',
        className?.container,
      )}
    >
      <h2 className={cx('text-sm text-slate-600', className?.title)}>{title}</h2>
      <ul className={cx('flex w-full flex-col gap-2', className?.list)}>{children}</ul>
    </div>
  );
}
