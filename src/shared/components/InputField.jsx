import React, { useState } from 'react';
import { Eye, EyeOff, MaterialIcon } from '../../assets/icons.js';

export const InputField = ({
  id,
  name,
  label,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  icon,
  materialIcon,
  required = false,
  error = '',
  className = '',
  autoComplete,
  readOnly = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={`space-y-1 ${className}`}>
      {label && (
        <label
          htmlFor={id || name}
          className="text-xs font-semibold tracking-wider text-[#464555] dark:text-[#c7c4d8] uppercase block ml-1"
        >
          {label}
        </label>
      )}

      <div className="relative group">
        {/* Left Icon */}
        {materialIcon ? (
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#777587] group-focus-within:text-[#4f46e5] transition-colors text-[20px] pointer-events-none">
            {materialIcon}
          </span>
        ) : icon ? (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#777587] group-focus-within:text-[#4f46e5] transition-colors pointer-events-none">
            {icon}
          </div>
        ) : null}

        {/* Text Input */}
        <input
          id={id || name}
          name={name}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          autoComplete={autoComplete}
          readOnly={readOnly}
          aria-readonly={readOnly}
          tabIndex={readOnly ? -1 : undefined}
          className={`w-full ${
            materialIcon || icon ? 'pl-11' : 'pl-4'
          } ${isPassword ? 'pr-12' : 'pr-4'} py-3 bg-white dark:bg-[#121f33] border ${
            error
              ? 'border-red-500 ring-1 ring-red-500'
              : 'border-[#c7c4d8] dark:border-[#213145] focus:border-[#4f46e5] focus:ring-1 focus:ring-[#4f46e5]'
          } rounded-lg text-base font-normal text-[#0b1c30] dark:text-white focus:outline-none transition-all placeholder:text-[#777587]/60 ${
            readOnly ? 'cursor-default opacity-80 focus:ring-0 focus:border-[#c7c4d8] dark:focus:border-[#213145]' : ''
          }`}
        />

        {/* Password Eye Toggle */}
        {isPassword && !readOnly && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#777587] hover:text-[#0b1c30] dark:hover:text-white transition-colors p-1"
            title={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              <span className="material-symbols-outlined text-[20px]">visibility_off</span>
            ) : (
              <span className="material-symbols-outlined text-[20px]">visibility</span>
            )}
          </button>
        )}
      </div>

      {error && <p className="text-xs text-red-500 ml-1 mt-1">{error}</p>}
    </div>
  );
};

export default InputField;