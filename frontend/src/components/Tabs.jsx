import React, { useState } from 'react';

export const Tabs = ({ tabs }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div className="tabs-void">
        {tabs.map((tab, i) => (
          <div 
            key={i} 
            className={`tab-link-void ${activeIndex === i ? 'active' : ''}`}
            onClick={() => setActiveIndex(i)}
          >
            {tab.label}
          </div>
        ))}
      </div>
      <div style={{ padding: '1rem', border: 'var(--border-thick)', background: 'var(--bg-primary)' }}>
        {tabs[activeIndex].content}
      </div>
    </div>
  );
};
