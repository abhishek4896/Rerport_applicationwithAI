import React from 'react';
import { ImageIcon } from 'lucide-react';

const PreviewImageComponent = ({ component }) => {
  const { content } = component;
  const { url, alt, caption } = content || {};

  // If no image URL, show placeholder
  if (!url) {
    return (
      <div className="preview-component">
        <div className="preview-graph-placeholder" style={{ height: '150px' }}>
          <div className="preview-graph-content">
            <ImageIcon className="preview-graph-icon" style={{ margin: '0 auto' }} />
            <div style={{ color: '#999', fontSize: '10pt' }}>Image placeholder</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="preview-component">
      <div className="preview-image-container">
        <img 
          src={url} 
          alt={alt || 'Image'} 
          className="preview-image"
        />
        {caption && (
          <div className="preview-image-caption">{caption}</div>
        )}
      </div>
    </div>
  );
};

export default PreviewImageComponent;