import React from 'react';

export const Spinner = ({ variant = 'spin' }) => {
  if (variant === 'dots') {
    return (
      <div className="spinner-void spinner-variant-dots">
        <div className="spinner-dot"></div>
        <div className="spinner-dot"></div>
        <div className="spinner-dot"></div>
      </div>
    );
  }
  return <div className={`spinner-void spinner-variant-${variant}`}></div>;
};
