import React from 'react';

const PreviewTableComponent = ({ component }) => {
  const { content, isExpression, expressionValue } = component;

  // If table is mapped to expression, show expression placeholder
  if (isExpression && expressionValue) {
    return (
      <div className="preview-component">
        <div className="preview-expression" style={{ display: 'block', padding: '12px' }}>
          <strong>Table Expression:</strong> {expressionValue}
        </div>
      </div>
    );
  }

  // Render table
  const { headers = [], rows = [] } = content || { headers: [], rows: [] };

  if (headers.length === 0 && rows.length === 0) {
    return (
      <div className="preview-component">
        <div style={{ padding: '12px', background: '#f5f5f5', borderRadius: '4px', color: '#666' }}>
          Empty table
        </div>
      </div>
    );
  }

  return (
    <div className="preview-component">
      <table className="preview-table">
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th key={index}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PreviewTableComponent;