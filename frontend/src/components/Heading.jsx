import React from 'react';

export const Heading = ({ level = 1, children, className = '' }) => {
  const Tag = `h${level}`;
  return (
    <Tag className={`heading-void heading-level-${level} ${className}`}>
      {children}
    </Tag>
  );
};
