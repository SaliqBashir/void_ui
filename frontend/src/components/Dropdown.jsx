import React, { useState } from 'react';
import { Button } from './Button';

export const Dropdown = ({ label, items, variant = 'primary' }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="dropdown-void" style={{ position: 'relative', display: 'inline-block' }}>
      <Button variant={variant} onClick={() => setIsOpen(!isOpen)}>
        {label} ▼
      </Button>
      {isOpen && (
        <div className="dropdown-menu-void">
          {items.map((item, idx) => (
            <a key={idx} href={item.href} className="dropdown-item-void">
              {item.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};
