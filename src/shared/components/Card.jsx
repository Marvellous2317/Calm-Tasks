import React from 'react';

export const Card = ({
  children,
  className = '',
  hoverEffect = true,
  onClick,
  id
}) => {
  return (
    <div
      id={id}
      onClick={onClick}
      className={`bg-white dark:bg-[#121f33] p-6 md:p-8 rounded-xl shadow-[0_2px_4px_rgba(0,0,0,0.05)] border border-[#c7c4d8]/40 dark:border-[#213145] ${
        hoverEffect ? 'kinetic-card' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
