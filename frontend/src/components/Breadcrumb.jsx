import React from 'react';

export const Breadcrumb = ({ items }) => {
  return (
    <nav aria-label="breadcrumb">
      <ol className="breadcrumb-void">
        {items.map((item, index) => (
          <li key={index} className="breadcrumb-item-void">
            {item.href ? (
              <a href={item.href} className="breadcrumb-link-void">{item.label}</a>
            ) : (
              <span>{item.label}</span>
            )}
            {index < items.length - 1 && <span className="breadcrumb-separator">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
};
