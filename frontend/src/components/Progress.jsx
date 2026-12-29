import React from 'react';

export const Progress = ({ value = 0, color = 'cyan' }) => {
  // Ensure value is between 0 and 100
  const clampedValue = Math.min(100, Math.max(0, value));
  
  return (
    <div className="progress-container-void">
      <div 
        className="progress-bar-void" 
        style={{
          width: `${clampedValue}%`,
          background: `var(--accent-${color})`,
          color: `var(--on-accent-${color})`
        }}
      >
        {clampedValue > 5 ? `${clampedValue}%` : ''}
      </div>
    </div>
  );
};
