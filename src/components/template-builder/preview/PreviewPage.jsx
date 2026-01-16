import React from 'react';

const PreviewPage = ({ children, pageNumber }) => {
  return (
    <div className="preview-page">
      {children}
      
      {/* Optional: Page number at bottom */}
      {pageNumber && (
        <div style={{
          position: 'absolute',
          bottom: '10mm',
          right: '20mm',
          fontSize: '9pt',
          color: '#999'
        }}>
          Page {pageNumber}
        </div>
      )}
    </div>
  );
};

export default PreviewPage;