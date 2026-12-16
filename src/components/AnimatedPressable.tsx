import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';

type AnimatedPressableProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    className?: string;
  }
>;

export const AnimatedPressable = ({
  children,
  className = '',
  type = 'button',
  ...props
}: AnimatedPressableProps) => (
  <button
    type={type}
    className={`cursor-pointer border-0 text-left transition-transform duration-100 ease-out active:scale-[0.97] disabled:cursor-default disabled:active:scale-100 ${className}`}
    {...props}
  >
    {children}
  </button>
);
