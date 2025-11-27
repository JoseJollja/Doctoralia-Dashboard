import { ComponentPropsWithRef } from 'react';
import { ButtonVariant } from './button.enum';
import cx from '@/libs/cx';

interface ButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: ButtonVariant;
}

export default function Button({ variant, className, ...props }: ButtonProps) {
  const variantStyles: Record<ButtonVariant, string> = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'border border-slate-300 hover:bg-gray-700',
  };

  return (
    <button
      className={cx(
        'w-full rounded-lg p-2 text-center',
        variantStyles[variant || ButtonVariant.PRIMARY],
        className,
      )}
      {...props}
    />
  );
}
