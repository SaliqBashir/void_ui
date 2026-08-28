import React from 'react';

export const Button = ({ children, variant = 'primary', onClick, ...props }) => {
  return (
    <button 
      className={`btn-void btn-${variant}`} 
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};
