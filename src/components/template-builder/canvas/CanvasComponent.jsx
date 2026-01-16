import React from 'react';
import { FileText, Table, Image as ImageIcon, BarChart3, Trash2 } from 'lucide-react';
import TextComponent from '../components/TextComponent';
import TableComponent from '../components/TableComponent';
import ImageComponent from '../components/ImageComponent';
import GraphComponent from '../components/GraphComponent';

const CanvasComponent = ({ component, sectionId, onRemove, onUpdate }) => {
  const getIcon = () => {
    switch (component.type) {
      case 'text': return FileText;
      case 'table': return Table;
      case 'image': return ImageIcon;
      case 'graph': return BarChart3;
      default: return FileText;
    }
  };

  const Icon = getIcon();

  const renderComponent = () => {
    switch (component.type) {
      case 'text':
        return <TextComponent component={component} onUpdate={onUpdate} />;
      case 'table':
        return <TableComponent component={component} onUpdate={onUpdate} />;
      case 'image':
        return <ImageComponent component={component} onUpdate={onUpdate} />;
      case 'graph':
        return <GraphComponent component={component} onUpdate={onUpdate} />;
      default:
        return null;
    }
  };

  return (
    <div className="group relative bg-gray-50 rounded-lg border border-gray-200 p-4 hover:border-gray-300 transition-colors">
      {/* Component Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-700 capitalize">
            {component.type}
          </span>
          {component.isExpression && (
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
              Expression
            </span>
          )}
        </div>
        
        <button
          onClick={onRemove}
          className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-all"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Component Content */}
      {renderComponent()}
    </div>
  );
};

export default CanvasComponent;