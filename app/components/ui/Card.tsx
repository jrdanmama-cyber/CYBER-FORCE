'use client';

import React from 'react';
import { classNames } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  interactive?: boolean;
  variant?: 'default' | 'elevated' | 'flat';
}

export function Card({
  children,
  interactive = false,
  variant = 'default',
  className,
  ...props
}: CardProps) {
  const baseStyles = 'rounded-2xl';

  const variantStyles = {
    default: 'glass p-6',
    elevated: 'glass p-6 hover:shadow-glow-lg hover:-translate-y-2 transition-smooth',
    flat: 'bg-dark-800/50 border border-dark-700 p-6 rounded-2xl',
  };

  return (
    <div
      className={classNames(
        baseStyles,
        variantStyles[variant],
        interactive && 'cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
