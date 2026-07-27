import React from 'react';
import { getCategoryColor, getPriorityBadge } from '../../utils/helpers.js';

export const Badge = ({
  type = 'category', // 'category' | 'priority' | 'custom'
  value = '',
  className = ''
}) => {
  if (type === 'category') {
    const style = getCategoryColor(value);
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${style.bg} ${style.text} ${style.border} ${className}`}
      >
        {value}
      </span>
    );
  }

  if (type === 'priority') {
    const badge = getPriorityBadge(value);
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${badge.bg} ${badge.text} ${className}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`}></span>
        {badge.label}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 ${className}`}
    >
      {value}
    </span>
  );
};

export default Badge;
