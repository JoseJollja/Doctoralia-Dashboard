'use client';
import cx from '@/libs/cx';
import { ComponentPropsWithRef, useState } from 'react';
import { LuEye, LuEyeClosed } from 'react-icons/lu';

interface InputProps extends Omit<ComponentPropsWithRef<'input'>, 'className'> {
  className?: {
    container?: string;
    input?: string;
  };
  errors?: string;
}

export default function Input({ className, ref, type, ...props }: InputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={cx('flex w-full flex-col gap-1', className?.container)}>
      <div className={cx('w-full', type === 'password' && 'flex')}>
        <input
          className={cx(
            'w-full rounded-lg border border-slate-300 bg-white p-2 text-sm placeholder:text-slate-300',
            type === 'password' && 'type-text rounded-l-lg rounded-r-none',
            className?.input,
          )}
          ref={ref}
          type={type === 'password' ? (showPassword ? 'text' : 'password') : type}
          {...props}
        />
        {type === 'password' && (
          <button
            type="button"
            className="rounded-r-lg border border-l-0 border-slate-300 p-2"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <LuEyeClosed /> : <LuEye />}
          </button>
        )}
      </div>
      {props.errors && <p className="text-sm text-red-600">{props.errors}</p>}
    </div>
  );
}
