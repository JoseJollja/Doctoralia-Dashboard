import cx from '@/libs/cx';
import { HTMLAttributes } from 'react';

export default function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cx(
        'flex items-center gap-2 rounded-full border border-white px-3 py-2 text-sm',
        className,
      )}
      {...props}
    />
  );
}
