import React from 'react';
import PreviewTextComponent from './PreviewTextComponent';
import PreviewTableComponent from './PreviewTableComponent';
import PreviewImageComponent from './PreviewImageComponent';
import PreviewGraphComponent from './PreviewGraphComponent';

const PreviewSection = ({ section }) => {
  const { subsectionName, sectionName, components = [] } = section;

  const renderComponent = (component) => {
    switch (component.type) {
      case 'text':
        return <PreviewTextComponent key={component.id} component={component} />;
      case 'table':
        return <PreviewTableComponent key={component.id} component={component} />;
      case 'image':
        return <PreviewImageComponent key={component.id} component={component} />;
      case 'graph':
        return <PreviewGraphComponent key={component.id} component={component} />;
      default:
        return null;
    }
  };

  return (
    <div className="preview-section">
      {/* Section Header */}
      <div className="preview-section-header">
        {sectionName}
      </div>

      {/* Subsection Title */}
      <div className="preview-section-title">
        {subsectionName}
      </div>

      {/* Components */}
      {components.length > 0 ? (
        components.map(component => renderComponent(component))
      ) : (
        <div style={{ padding: '12px', background: '#f9f9f9', borderRadius: '4px', color: '#999', fontSize: '10pt' }}>
          No content in this section
        </div>
      )}
    </div>
  );
};

export default PreviewSection;