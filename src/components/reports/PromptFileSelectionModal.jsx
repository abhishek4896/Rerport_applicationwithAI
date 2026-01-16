import React, { useState } from 'react';
import { X, Sparkles, CheckCircle } from 'lucide-react';
import Button from '../ui/Button';
import { getAllPromptFiles } from '../../config/ai-prompts/systemPrompts.config';

const PromptFileSelectionModal = ({ isOpen, onClose, onApply }) => {
  const [selectedPromptFile, setSelectedPromptFile] = useState(null);
  const promptFiles = getAllPromptFiles();

  const handleApply = () => {
    if (!selectedPromptFile) return;
    
    onApply(selectedPromptFile.id);
    onClose();
  };

  const handleCancel = () => {
    setSelectedPromptFile(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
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
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Choose Prompt File
                </h3>
                <p className="text-sm text-gray-500">
                  Select a prompt file to apply to all text components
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
            <div className="space-y-3">
              {promptFiles.map((promptFile) => {
                const isSelected = selectedPromptFile?.id === promptFile.id;
                
                return (
                  <button
                    key={promptFile.id}
                    onClick={() => setSelectedPromptFile(promptFile)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      isSelected
                        ? 'border-purple-600 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300 bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Radio Indicator */}
                      <div className="mt-0.5">
                        {isSelected ? (
                          <CheckCircle className="w-5 h-5 text-purple-600" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-gray-300"></div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h4 className={`font-semibold mb-1 ${
                          isSelected ? 'text-purple-900' : 'text-gray-900'
                        }`}>
                          {promptFile.name}
                        </h4>
                        <p className={`text-sm ${
                          isSelected ? 'text-purple-700' : 'text-gray-600'
                        }`}>
                          {promptFile.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Info Box */}
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex gap-3">
                <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-800">
                  <p className="font-medium mb-1">How it works:</p>
                  <ul className="list-disc list-inside space-y-1 text-blue-700">
                    <li>System prompts will be auto-mapped to each subsection</li>
                    <li>All text components will be marked for AI generation</li>
                    <li>Users can still add their own custom instructions</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
            <Button variant="ghost" onClick={handleCancel}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleApply}
              disabled={!selectedPromptFile}
            >
              Apply to All Components
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromptFileSelectionModal;