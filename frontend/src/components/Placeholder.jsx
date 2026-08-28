import React from 'react';

export const Placeholder = ({ width = '100%', height = '20px', className = '' }) => {
  return (
    <div className={`placeholder-void ${className}`} style={{ width, height }}></div>
  );
};
