import React from 'react';

const Badge = ({ children, variant = 'primary', className = '' }) => {
  const variants = {
    primary: 'bg-[#032D60] text-white',
    secondary: 'bg-gray-200 text-gray-900',
    success: 'bg-green-100 text-green-800',
    danger: 'bg-red-100 text-red-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800'
  };
  
  return (
    <span className={`
      px-2 py-0.5 text-xs font-semibold rounded-full
      ${variants[variant]}
      ${className}
    `}>
      {children}
    </span>
  );
};

export default Badge;