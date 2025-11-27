'use client';
import { ValueProps } from '@/interfaces/type';
import cx from '@/libs/cx';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { LuChevronDown } from 'react-icons/lu';

interface SelectProps {
  options: ValueProps[];
  selected?: ValueProps;
  placeholder?: string;
  onSelect?: (value: ValueProps) => void;
  className?: {
    container?: string;
    option?: string;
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

  return (
    <div
      className={cx(
        'relative flex w-full items-center gap-3 bg-white p-2 text-slate-400',
        className?.container,
      )}
      onClick={() => {
        setIsOpen(!isOpen);
      }}
    >
      <p>{selected ? selected.label : placeholder}</p>
      <span>
        <LuChevronDown />
      </span>
    </div>
  );
}
