import React, { useState, useEffect } from 'react';

export const Toast = ({ title, message, duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className="toast-void">
      <div className="toast-header">
        <span>{title}</span>
        <button onClick={onClose} style={{ border: 'none', background: 'transparent', fontWeight: 700, cursor: 'pointer' }}>X</button>
      </div>
      <div style={{ fontSize: '0.85rem' }}>{message}</div>
    </div>
  );
};

export const ToastContainer = ({ toasts, removeToast }) => {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <Toast 
          key={t.id} 
          title={t.title} 
          message={t.message} 
          duration={t.duration} 
          onClose={() => removeToast(t.id)} 
        />
      ))}
    </div>
  );
};
