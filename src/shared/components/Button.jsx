import React from 'react';

export const Button = ({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  loading = false,
  icon = null,
  iconRight = null,
  fullWidth = false,
  className = ''
}) => {
  // Base button styles
  const baseClasses =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all focus:outline-none cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed';

  // Variant styling matching CalmTasks design specs
  const variantClasses = {
    primary:
      'bg-[#4f46e5] text-white shadow-[0_10px_15px_-3px_rgba(79,70,229,0.2)] hover:bg-[#4338ca] active:scale-[0.98]',
    secondary:
      'bg-[#006a61] text-white shadow-[0_10px_15px_-3px_rgba(0,106,97,0.2)] hover:bg-[#005049] active:scale-[0.98]',
    social:
      'bg-white dark:bg-[#121f33] border border-[#c7c4d8] dark:border-[#213145] text-[#0b1c30] dark:text-white hover:bg-[#e5eeff]/50 dark:hover:bg-[#213145] active:scale-[0.98]',
    outline:
      'border border-[#c7c4d8] dark:border-[#213145] text-[#0b1c30] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800',
    ghost:
      'text-[#464555] dark:text-[#c7c4d8] hover:text-[#0b1c30] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800',
    danger:
      'bg-red-600 text-white hover:bg-red-700 shadow-sm active:scale-[0.98]'
  };

  // Size styling
  const sizeClasses = {
    sm: 'py-1.5 px-3 text-xs',
    md: 'py-3 px-6 text-base',
    lg: 'py-3.5 px-8 text-lg'
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${
        sizeClasses[size] || sizeClasses.md
      } ${widthClass} ${className}`}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="material-symbols-outlined animate-spin text-[20px]">
            progress_activity
          </span>
          <span>{children || 'Loading...'}</span>
        </span>
      ) : (
        <>
          {icon && <span className="flex items-center">{icon}</span>}
          <span>{children}</span>
          {iconRight && <span className="flex items-center">{iconRight}</span>}
        </>
      )}
    </button>
  );
};

export default Button;
