import cx from '@/libs/cx';
import Link from 'next/link';
import { PropsWithChildren } from 'react';

interface TreeNodeProps {
  condition: boolean;
  className?: {
    active?: string;
    link?: string;
  };
  href: string;
}

export default function TreeNode({
  condition,
  className,
  children,
  href,
}: PropsWithChildren<TreeNodeProps>) {
  return (
    <li
      className={cx('w-full', className?.active, condition && 'w-full rounded-lg bg-blue-100/40')}
    >
      <Link href={href} className={cx('px-2 py-1', className?.link, condition && 'text-blue-800')}>
        {children}
      </Link>
    </li>
  );
}
