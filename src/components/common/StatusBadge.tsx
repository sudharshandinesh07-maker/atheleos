import React from 'react';
import { StatusType } from '../../types';

interface StatusBadgeProps {
  status: StatusType;
  showDot?: boolean;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, showDot = true, size = 'sm' }) => {
  const config = {
    stable: {
      label: 'Stable',
      textColor: 'text-[#27D69A]',
      dotBg: 'bg-[#27D69A]',
      bg: 'bg-[#27D69A]/10 border-[#27D69A]/20',
    },
    monitor: {
      label: 'Monitor',
      textColor: 'text-[#F4B740]',
      dotBg: 'bg-[#F4B740]',
      bg: 'bg-[#F4B740]/10 border-[#F4B740]/20',
    },
    attention: {
      label: 'Attention',
      textColor: 'text-[#FF5C67]',
      dotBg: 'bg-[#FF5C67]',
      bg: 'bg-[#FF5C67]/10 border-[#FF5C67]/20',
    },
  }[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium tracking-wide uppercase ${
        size === 'sm' ? 'text-[11px]' : 'text-xs'
      } ${config.textColor}`}
    >
      {showDot && (
        <span
          className={`h-1.5 w-1.5 rounded-full ${config.dotBg} shrink-0 animate-pulse`}
          aria-hidden="true"
        />
      )}
      <span>{config.label}</span>
    </span>
  );
};
