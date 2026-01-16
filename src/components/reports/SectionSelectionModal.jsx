import React, { useState } from 'react';
import { X, FileText, Trash2, AlertTriangle } from 'lucide-react';
import Button from '../ui/Button';
import ConfirmationModal from '../ui/ConfirmationModal';

const SectionSelectionModal = ({ isOpen, onClose, onNext, sections, templateName }) => {
  const [selectedSections, setSelectedSections] = useState(
    sections.map(s => s.id) // All selected by default
  );
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [sectionToDelete, setSectionToDelete] = useState(null);

  const handleToggleSection = (sectionId) => {
    if (selectedSections.includes(sectionId)) {
      // Remove section - show warning
      const section = sections.find(s => s.id === sectionId);
      setSectionToDelete(section);
      setShowDeleteConfirm(true);
    } else {
      // Add section
      setSelectedSections(prev => [...prev, sectionId]);
    }
  };

  const handleConfirmDelete = () => {
    if (sectionToDelete) {
      setSelectedSections(prev => prev.filter(id => id !== sectionToDelete.id));
    }
    setShowDeleteConfirm(false);
    setSectionToDelete(null);
  };

  const handleNext = () => {
    const selected = sections.filter(s => selectedSections.includes(s.id));
    onNext(selected);
  };

  const handleCancel = () => {
    // Reset to all selected
    setSelectedSections(sections.map(s => s.id));
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={handleCancel}
        />

        {/* Modal */}
        <div className="flex min-h-full items-center justify-center p-4">
          <div
            className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-[#032D60] to-[#5932EA] rounded-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Select Sections
                  </h3>
                  <p className="text-sm text-gray-500">
                    Step 2 of 2 • {templateName}
                  </p>
                </div>
              </div>
              <button
                onClick={handleCancel}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              <p className="text-sm text-gray-600 mb-4">
                Select which sections to include in your report. You can remove any sections you don't need.
              </p>

              {/* Section Count */}
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  {selectedSections.length} of {sections.length} sections selected
                </span>
                {selectedSections.length === 0 && (
                  <span className="text-xs text-red-600">
                    ⚠️ At least one section required
                  </span>
                )}
              </div>

              {/* Sections List */}
              <div className="max-h-[50vh] overflow-y-auto space-y-2">
                {sections.map((section) => {
                  const isSelected = selectedSections.includes(section.id);
                  
                  return (
                    <div
                      key={section.id}
                      className={`flex items-center justify-between p-4 rounded-lg border-2 transition-all ${
                        isSelected
                          ? 'border-[#032D60] bg-blue-50'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-3 flex-1">
                        {/* Color Indicator */}
                        <div
                          className="w-4 h-4 rounded-full flex-shrink-0"
                          style={{ backgroundColor: section.sectionColor }}
                        />
                        
                        {/* Section Info */}
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">
                            {section.subsectionName}
                          </h4>
                          {section.description && (
                            <p className="text-xs text-gray-500 mt-0.5">
                              {section.description}
                            </p>
                          )}
                        </div>

                        {/* Component Count */}
                        <div className="text-xs text-gray-500">
                          {section.components?.length || 0} components
                        </div>
                      </div>

                      {/* Delete Button */}
                      <button
                        onClick={() => handleToggleSection(section.id)}
                        className={`ml-3 p-2 rounded-lg transition-colors ${
                          isSelected
                            ? 'text-red-600 hover:bg-red-50'
                            : 'text-green-600 hover:bg-green-50'
                        }`}
                        title={isSelected ? 'Remove section' : 'Add section'}
                      >
                        {isSelected ? (
                          <Trash2 className="w-5 h-5" />
                        ) : (
                          <span className="text-sm font-medium px-2">Add</span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
              <Button variant="ghost" onClick={handleCancel}>
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleNext}
                disabled={selectedSections.length === 0}
              >
                Next →
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={showDeleteConfirm}
        onClose={() => {
          setShowDeleteConfirm(false);
          setSectionToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Remove Section?"
        message={`Are you sure you want to remove "${sectionToDelete?.subsectionName}" from this report?`}
        confirmText="Remove"
        cancelText="Cancel"
        type="warning"
      />
    </>
  );
};

export default SectionSelectionModal;