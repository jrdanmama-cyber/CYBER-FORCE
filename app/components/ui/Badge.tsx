'use client';

import React from 'react';
import { classNames } from '@/lib/utils';

type BadgeVariant = 'pending' | 'processing' | 'completed' | 'cancelled' | 'approved' | 'suspended' | 'new' | 'read' | 'responded' | 'active' | 'inactive' | 'admin' | 'super_admin' | 'default';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  className?: string;
}

const variantMap: Record<BadgeVariant, string> = {
  pending:     'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  processing:  'bg-blue-500/20  text-blue-400  border-blue-500/30',
  completed:   'bg-green-500/20 text-green-400 border-green-500/30',
  cancelled:   'bg-red-500/20   text-red-400   border-red-500/30',
  approved:    'bg-green-500/20 text-green-400 border-green-500/30',
  suspended:   'bg-orange-500/20 text-orange-400 border-orange-500/30',
  new:         'bg-cyan-500/20  text-cyan-400  border-cyan-500/30',
  read:        'bg-gray-500/20  text-gray-400  border-gray-500/30',
  responded:   'bg-purple-500/20 text-purple-400 border-purple-500/30',
  active:      'bg-green-500/20 text-green-400 border-green-500/30',
  inactive:    'bg-gray-500/20  text-gray-400  border-gray-500/30',
  admin:       'bg-cyan-500/20  text-cyan-400  border-cyan-500/30',
  super_admin: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  default:     'bg-dark-700 text-gray-300 border-dark-600',
};

export function Badge({ label, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={classNames(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border',
        variantMap[variant] ?? variantMap.default,
        className
      )}
    >
      {label}
    </span>
  );
}
