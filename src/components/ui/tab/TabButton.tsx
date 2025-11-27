'use client';
import { PropsWithChildren } from 'react';
import { motion } from 'motion/react';
import cx from '@/libs/cx';

export interface TabButtonProps {
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function TabButton({
  isActive,
  onClick,
  children,
  className,
}: PropsWithChildren<TabButtonProps>) {
  return (
    <button
      className={cx(
        'relative w-full px-0.5 py-3 text-slate-400',
        className,
        isActive && 'font-semibold text-slate-900',
      )}
      onClick={onClick}
    >
      {children}

      {isActive && (
        <motion.span
          layoutId="tab-indicator"
          className="absolute top-full left-0 h-0.5 w-full -translate-y-px bg-slate-400"
          transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
        />
      )}
    </button>
  );
}
