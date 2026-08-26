import React from 'react';
import { RelationshipStatus } from '../types';

interface RelationshipBadgeProps {
  status: RelationshipStatus;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export const RelationshipBadge: React.FC<RelationshipBadgeProps> = ({
  status,
  size = 'sm',
  showIcon = true
}) => {
  const getBadgeConfig = (st: RelationshipStatus) => {
    switch (st) {
      case 'Married':
        return {
          icon: '👰🤵',
          label: 'Married',
          classes: 'bg-emerald-50 text-emerald-700 border-emerald-200/70',
          dot: 'bg-emerald-500'
        };
      case 'Engaged':
        return {
          icon: '💍',
          label: 'Engaged',
          classes: 'bg-purple-50 text-purple-700 border-purple-200/70',
          dot: 'bg-purple-500'
        };
      case 'In a Relationship':
        return {
          icon: '❤️',
          label: 'In a Relationship',
          classes: 'bg-rose-50 text-rose-700 border-rose-200/70',
          dot: 'bg-rose-500'
        };
      case 'Single':
        return {
          icon: '💫',
          label: 'Single',
          classes: 'bg-amber-50 text-amber-700 border-amber-200/70',
          dot: 'bg-amber-500'
        };
      case 'Searching for Love':
        return {
          icon: '✨',
          label: 'Seeking Love',
          classes: 'bg-sky-50 text-sky-700 border-sky-200/70',
          dot: 'bg-sky-500'
        };
      case "It's Complicated":
        return {
          icon: '🥀',
          label: "It's Complicated",
          classes: 'bg-slate-100 text-slate-700 border-slate-200',
          dot: 'bg-slate-500'
        };
      default:
        return {
          icon: '💖',
          label: status,
          classes: 'bg-rose-50 text-rose-700 border-rose-200',
          dot: 'bg-rose-500'
        };
    }
  };

  const config = getBadgeConfig(status);

  const sizeClasses = {
    sm: 'text-[11px] px-2 py-0.5 font-semibold gap-1',
    md: 'text-xs px-2.5 py-1 font-medium gap-1.5',
    lg: 'text-sm px-3.5 py-1.5 font-medium gap-2'
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border shadow-xs transition-colors ${config.classes} ${sizeClasses[size]}`}
    >
      {showIcon && <span className="text-xs leading-none">{config.icon}</span>}
      <span className="truncate">{config.label}</span>
    </span>
  );
};
