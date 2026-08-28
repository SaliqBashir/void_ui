import React from 'react';

export const Card = ({ title, children, style }) => {
  return (
    <div className="card-void" style={style}>
      {title && <h3 style={{ marginBottom: '1.5rem', background: 'var(--text-primary)', color: 'var(--bg-primary)', display: 'inline-block', padding: '0.2rem 0.5rem' }}>{title}</h3>}
      <div>{children}</div>
    </div>
  );
};
