import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'secondary',
  size = 'md',
  className = '',
  type = 'button',
  ...rest
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-md transition-all duration-150 ease-out active:scale-[0.98] motion-reduce:active:scale-100 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none whitespace-nowrap';
  const sizes = {
    sm: 'text-xs px-2.5 py-1.5 min-h-[34px] sm:min-h-[30px]',
    md: 'text-sm px-3.5 py-2 min-h-[42px] sm:min-h-[36px]',
    lg: 'text-base px-5 py-2.5 min-h-[46px] sm:min-h-[42px]',
  };
  const variants = {
    primary: 'bg-accent text-white hover:bg-accent-hover border border-transparent',
    secondary: 'bg-surface text-text border border-border hover:bg-surface-2',
    ghost: 'bg-transparent text-muted hover:text-text hover:bg-surface-2 border border-transparent',
    danger: 'bg-danger text-white hover:opacity-90 border border-transparent',
  };
  return <button type={type} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest} />;
};
