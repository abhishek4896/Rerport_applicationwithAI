import React, { useState } from 'react';
import { ChevronDown, ChevronRight, FileStack, Save, X } from 'lucide-react';
import Button from '../../ui/Button';

const SectionDetails = ({ section, onUpdate }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(section.subsectionName);
  const [editedDescription, setEditedDescription] = useState(section.description);

  const handleSave = () => {
    onUpdate(section.id, {
      subsectionName: editedName,
      description: editedDescription
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedName(section.subsectionName);
    setEditedDescription(section.description);
    setIsEditing(false);
  };

  return (
    <div className="p-4 bg-blue-50">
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
        <FileStack className="w-4 h-4 text-[#032D60]" />
        <h3 className="text-sm font-semibold text-gray-900 flex-1 text-left">
          Section Details
        </h3>
      </button>

      {/* Content */}
      {isExpanded && (
        <div className="space-y-3">
          {/* Section ID (Read-only) */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Section ID
            </label>
            <div className="text-sm text-gray-600 bg-white px-3 py-2 rounded border border-gray-200">
              {section.subsectionId.toUpperCase()}
            </div>
          </div>

          {/* Section Name (Editable) */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Section Name
            </label>
            {isEditing ? (
              <input
                type="text"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#032D60]"
              />
            ) : (
              <div className="text-sm text-gray-900 font-medium">
                {section.subsectionName}
              </div>
            )}
          </div>

          {/* Description (Editable) */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">
              Description
            </label>
            {isEditing ? (
              <textarea
                value={editedDescription}
                onChange={(e) => setEditedDescription(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#032D60] resize-none"
              />
            ) : (
              <div className="text-sm text-gray-700">
                {section.description}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {isEditing ? (
            <div className="flex gap-2">
              <Button
                variant="primary"
                size="sm"
                onClick={handleSave}
                fullWidth
              >
                <Save className="w-3 h-3 mr-1" />
                Save
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCancel}
                fullWidth
              >
                <X className="w-3 h-3 mr-1" />
                Cancel
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(true)}
              fullWidth
            >
              Edit Details
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default SectionDetails;