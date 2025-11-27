import cx from '@/libs/cx';
import React, { PropsWithChildren } from 'react';

export default function Profile({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <span
      className={cx(
        'bg-primary-dark/50 flex size-24 items-center justify-center rounded-full text-3xl font-bold text-white',
        className,
      )}
    >
      {children}
    </span>
  );
}
