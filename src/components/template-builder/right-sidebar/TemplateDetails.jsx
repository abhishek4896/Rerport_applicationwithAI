import React, { useState } from 'react';
import { ChevronDown, ChevronRight, FileText, Lock, Check } from 'lucide-react';

const TemplateDetails = ({ metadata, onUpdate }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(metadata.templateName || '');
  const [editedDescription, setEditedDescription] = useState(metadata.description || '');

  // Update local state when metadata changes from outside
  React.useEffect(() => {
    setEditedName(metadata.templateName || '');
    setEditedDescription(metadata.description || '');
  }, [metadata.templateName, metadata.description]);

  const handleSave = () => {
    if (onUpdate) {
      onUpdate({
        templateName: editedName,
        description: editedDescription
      });
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedName(metadata.templateName || '');
    setEditedDescription(metadata.description || '');
    setIsEditing(false);
  };

  // Auto-save on blur (when user clicks outside)
  const handleNameBlur = () => {
    if (editedName !== metadata.templateName) {
      if (onUpdate) {
        onUpdate({
          templateName: editedName,
          description: metadata.description
        });
      }
    }
  };

  const handleDescriptionBlur = () => {
    if (editedDescription !== metadata.description) {
      if (onUpdate) {
        onUpdate({
          templateName: metadata.templateName,
          description: editedDescription
        });
      }
    }
  };

  return (
    <div className="p-4">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-2 mb-3"
      >
        {isExpanded ? (
          <ChevronDown className="w-4 h-4 text-gray-500" />
        ) : (
          <ChevronRight className="w-4 h-4 text-gray-500" />
        )}
        <FileText className="w-4 h-4 text-[#032D60]" />
        <h3 className="text-sm font-semibold text-gray-900 flex-1 text-left">
          Template Details
        </h3>
      </button>

      {/* Content */}
      {isExpanded && (
        <div className="space-y-3">
          {/* Template Name - EDITABLE */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Name
            </label>
            <input
              type="text"
              value={editedName}
              onChange={(e) => setEditedName(e.target.value)}
              onBlur={handleNameBlur}
              placeholder="Enter template name"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#032D60] focus:border-[#032D60] hover:border-gray-400 transition-colors"
            />
          </div>

          {/* Description - EDITABLE */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Description
            </label>
            <textarea
              value={editedDescription}
              onChange={(e) => setEditedDescription(e.target.value)}
              onBlur={handleDescriptionBlur}
              placeholder="Enter template description"
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#032D60] focus:border-[#032D60] hover:border-gray-400 transition-colors resize-none"
            />
          </div>

          {/* Framework - LOCKED */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1 flex items-center gap-1">
              Framework
              <Lock className="w-3 h-3" />
            </label>
            <div className="text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200 cursor-not-allowed">
              {metadata.baseTemplate || 'N/A'}
            </div>
          </div>

          {/* Output Format - LOCKED */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1 flex items-center gap-1">
              Output Format
              <Lock className="w-3 h-3" />
            </label>
            <div className="text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200 uppercase cursor-not-allowed">
              {metadata.outputFormat || 'PDF'}
            </div>
          </div>

          {/* Helper Text */}
          <div className="text-xs text-gray-500 bg-blue-50 border border-blue-200 rounded p-2">
            <strong>Tip:</strong> Changes are saved automatically when you click outside the field
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateDetails;