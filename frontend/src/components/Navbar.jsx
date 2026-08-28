import React, { useState, useEffect } from 'react';
import { Button } from './Button';

export const Navbar = ({ brand, links }) => {
  const [isFloating, setIsFloating] = useState(false);
  const [mode, setMode] = useState('light');
  const [palette, setPalette] = useState('default');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsFloating(true);
      } else {
        setIsFloating(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMode = () => {
    if (mode === 'light') {
      document.documentElement.setAttribute('data-theme', 'dark');
      setMode('dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      setMode('light');
    }
  };

  const togglePalette = () => {
    if (palette === 'default') {
      document.documentElement.setAttribute('data-palette', 'retro');
      setPalette('retro');
    } else {
      document.documentElement.removeAttribute('data-palette');
      setPalette('default');
    }
  };

  return (
    <nav className={`nav-void ${isFloating ? 'floating' : ''}`}>
      <div className="nav-brand">{brand}</div>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {links.map((link, i) => (
          <a key={i} href={link.href} className="nav-link-void">
            {link.label}
          </a>
        ))}
        <span style={{ borderLeft: '2px solid var(--border-color)', height: '20px', margin: '0 0.5rem' }}></span>
        <Button variant="primary" onClick={toggleMode} style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem' }}>
          MODE: {mode.toUpperCase()}
        </Button>
        <Button variant="cyan" onClick={togglePalette} style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem' }}>
          PALETTE: {palette.toUpperCase()}
        </Button>
      </div>
    </nav>
  );
};
