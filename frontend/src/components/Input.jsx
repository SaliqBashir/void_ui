import React from 'react';

export const Input = ({ label, type = 'text', placeholder, value, onChange, ...props }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
      {label && <label style={{ fontWeight: 700, textTransform: 'uppercase' }}>{label}</label>}
      <input 
        type={type} 
        className="input-void" 
        placeholder={placeholder} 
        value={value} 
        onChange={onChange}
        {...props} 
      />
    </div>
  );
};
