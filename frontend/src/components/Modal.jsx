import React from 'react';
import { Button } from './Button';

export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div 
        className="card-void" 
        onClick={e => e.stopPropagation()} 
        style={{ width: '100%', maxWidth: '500px', margin: '2rem' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: 'var(--border-thick)', paddingBottom: '1rem' }}>
          <h2 style={{ margin: 0 }}>{title}</h2>
          <Button variant="primary" onClick={onClose} style={{ padding: '0.2rem 0.5rem' }}>X</Button>
        </div>
        <div style={{ marginBottom: '2rem' }}>
          {children}
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          <Button variant="primary" onClick={onClose}>Cancel</Button>
          <Button variant="cyan" onClick={onClose}>Confirm</Button>
        </div>
      </div>
    </div>
  );
};
