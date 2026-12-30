import React, { useState, useEffect } from 'react';
import { Button } from './Button';

export const Navbar = ({ brand, links, brandTooltip = 'Very Opinionated Interface Design' }) => {
  const [isFloating, setIsFloating] = useState(false);
  const [mode, setMode] = useState(() =>
    window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  );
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

  useEffect(() => {
    if (mode === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [mode]);

  useEffect(() => {
    if (palette === 'retro') {
      document.documentElement.setAttribute('data-palette', 'retro');
    } else {
      document.documentElement.removeAttribute('data-palette');
    }
  }, [palette]);

  const toggleMode = () => setMode(prev => (prev === 'light' ? 'dark' : 'light'));
  const togglePalette = () => setPalette(prev => (prev === 'default' ? 'retro' : 'default'));

  return (
    <nav className={`nav-void ${isFloating ? 'floating' : ''}`}>
      <div className="nav-brand" data-tooltip={brandTooltip} tabIndex={0}>{brand}</div>
      <div className="nav-controls" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {links.map((link, i) => (
          <a key={i} href={link.href} className="nav-link-void">
            {link.label}
          </a>
        ))}
        <span className="nav-separator" style={{ borderLeft: '2px solid var(--border-color)', height: '20px', margin: '0 0.5rem' }}></span>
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
