import React from 'react';

export const Badge = ({ children, variant = 'dark' }) => {
  return (
    <span className={`badge-void badge-${variant}`}>
      {children}
    </span>
  );
};
