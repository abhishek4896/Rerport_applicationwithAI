
import React from 'react';
import { BarChart3 } from 'lucide-react';

const PreviewGraphComponent = ({ component }) => {
  const { content, isExpression, expressionValue } = component;

  // If graph is mapped to expression, show expression placeholder
  if (isExpression && expressionValue) {
    return (
      <div className="preview-component">
        <div className="preview-expression" style={{ display: 'block', padding: '12px' }}>
          <strong>Graph Expression:</strong> {expressionValue}
        </div>
      </div>
    );
  }

  const { type = 'bar', title = '' } = content || {};

  return (
    <div className="preview-component">
      <div className="preview-graph-placeholder">
        <div className="preview-graph-content">
          <BarChart3 className="preview-graph-icon" />
          {title && <div className="preview-graph-title">{title}</div>}
          <div className="preview-graph-type">{type} Chart</div>
          <div style={{ fontSize: '9pt', color: '#aaa', marginTop: '4px' }}>
            Chart will be rendered in final export
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviewGraphComponent;