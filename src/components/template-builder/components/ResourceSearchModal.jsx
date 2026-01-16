import React from 'react';
import { X, Database, Table, TrendingUp } from 'lucide-react';

const ResourceSearchModal = ({ 
  isOpen, 
  onClose, 
  onInsert 
}) => {
  const resourceTypes = [
    {
      id: 'field',
      label: 'Field Value',
      description: 'Insert a field value placeholder',
      icon: Database,
      color: '#5932EA',
      placeholder: '{{Field Value}}'
    },
    {
      id: 'table',
      label: 'Table Value',
      description: 'Insert a table value placeholder',
      icon: Table,
      color: '#0467AE',
      placeholder: '{{Table Value}}'
    },
    {
      id: 'metric',
      label: 'Metric Value',
      description: 'Insert a metric value placeholder',
      icon: TrendingUp,
      color: '#56ab2f',
      placeholder: '{{Metric Value}}'
    }
  ];

  const handleInsert = (placeholder) => {
    onInsert(placeholder);
    onClose();
  };

  const handleClose = () => {
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className="relative bg-white rounded-lg shadow-xl w-full max-w-lg transform transition-all"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                Insert Resource
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Select the type of resource to insert
              </p>
            </div>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6">
            <div className="space-y-3">
              {resourceTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => handleInsert(type.placeholder)}
                    className="w-full flex items-start p-4 border-2 border-gray-200 rounded-lg hover:border-[#032D60] hover:bg-blue-50 transition-all text-left group"
                  >
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 mr-4 transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${type.color}20` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: type.color }} />
                    </div>
                    <div className="flex-1">
                      <h5 className="font-semibold text-gray-900 mb-1">
                        {type.label}
                      </h5>
                      <p className="text-sm text-gray-600 mb-2">
                        {type.description}
                      </p>
                      <code className="text-xs font-mono text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {type.placeholder}
                      </code>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <p className="text-xs text-gray-500 text-center">
              Click on any option to insert it at cursor position
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceSearchModal;