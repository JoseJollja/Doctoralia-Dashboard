'use client';
import { useClose } from '@/hooks/useClose';
import { ValueProps } from '@/interfaces/type';
import cx from '@/libs/cx';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { LuChevronDown } from 'react-icons/lu';

interface SelectProps {
  options?: ValueProps[];
  selected?: ValueProps;
  placeholder?: string;
  onSelect?: (value: ValueProps) => void;
  className?: {
    container?: string;
    option?: string;
    main?: string;
    label?: string;
  };
}

export default function Select({
  options,
  selected,
  onSelect,
  className,
  placeholder,
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useClose({
    closeFunction: () => {
      setIsOpen(false);
    },
  });

  return (
    <div className={cx('relative w-full', className?.main)} ref={ref}>
      <div
        className={cx(
          'flex min-h-[55px] w-full items-center justify-between gap-3 rounded bg-white p-2 text-slate-400',
          className?.container,
        )}
        onClick={() => {
          setIsOpen(!isOpen);
        }}
      >
        <p>{selected ? selected.label : placeholder}</p>
        <span className={cx('transition-all', isOpen && 'rotate-180')}>
          <LuChevronDown />
        </span>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className="absolute top-full z-10 max-h-[200px] w-full min-w-min translate-y-1 bg-white shadow-lg"
            initial={{ height: 0, overflow: 'hidden' }}
            animate={{ height: 'auto', overflow: 'auto' }}
            exit={{ height: 0, overflow: 'hidden' }}
          >
            {options?.map((option) => (
              <li
                onClick={() => {
                  onSelect?.(option);
                  setIsOpen(false);
                }}
                key={option.value}
                className={cx('p-2 hover:bg-slate-200', className?.option)}
              >
                {option.component ? (
                  option.component(option.label)
                ) : (
                  <span className={cx('text-slate-400', className?.label)}>{option.label}</span>
                )}
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
