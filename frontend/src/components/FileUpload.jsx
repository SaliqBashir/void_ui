import React, { useState } from 'react';

export const FileUpload = () => {
  const [isDragActive, setIsDragActive] = useState(false);

  return (
    <div 
      className={`file-upload-void ${isDragActive ? 'drag-active' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setIsDragActive(true); }}
      onDragLeave={() => setIsDragActive(false)}
      onDrop={(e) => { e.preventDefault(); setIsDragActive(false); }}
    >
      Drop files here or click to upload
      <br/>
      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>MAX 5MB</span>
    </div>
  );
};
