import React from 'react';

export const Footer = ({ text, links }) => {
  return (
    <footer className="footer-void">
      <div className="footer-content">
        <div className="footer-brand">{text}</div>
        <div className="footer-links">
          {links && links.map((link, i) => (
            <a key={i} href={link.href} className="footer-link-void">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
