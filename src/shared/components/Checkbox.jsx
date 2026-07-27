import React from 'react';

export const Checkbox = ({
  id,
  name,
  checked,
  onChange,
  label,
  children,
  required = false,
  className = ''
}) => {
  return (
    <div className={`flex items-start gap-2 pt-1 ${className}`}>
      <div className="flex items-center h-5">
        <input
          id={id || name}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          required={required}
          className="custom-checkbox cursor-pointer shrink-0"
        />
      </div>
      {(label || children) && (
        <label
          htmlFor={id || name}
          className="text-sm font-normal text-[#464555] dark:text-[#c7c4d8] leading-tight cursor-pointer select-none"
        >
          {children || label}
        </label>
      )}
    </div>
  );
};

export default Checkbox;
