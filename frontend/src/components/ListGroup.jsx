import React from 'react';

export const ListGroup = ({ items }) => {
  return (
    <ul className="list-group-void">
      {items.map((item, idx) => (
        <li key={idx} className={`list-group-item-void ${item.active ? 'active' : ''}`}>
          {item.label}
        </li>
      ))}
    </ul>
  );
};
