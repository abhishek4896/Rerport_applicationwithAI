import React, { useState, useEffect } from 'react';
import { X, Wand2, PenTool, Sparkles } from 'lucide-react';
import Button from '../ui/Button';
import { ExpressionBuilder } from '@emitrix-io/expression-builder-ui'; // ✅ IMPORT

const SectionCreationModal = ({ 
  isOpen, 
  onClose, 
  section,
  onConfirm 
}) => {
  const [creationMethod, setCreationMethod] = useState(null);
  const [fieldValues, setFieldValues] = useState({});
  const [showExpressionBuilder, setShowExpressionBuilder] = useState(null); // ✅ Changed: stores fieldId

  // Reset state when modal opens with new section
  useEffect(() => {
    if (isOpen && section) {
      setCreationMethod(null);
      setFieldValues({});
      setShowExpressionBuilder(null);
    }
  }, [isOpen, section?.id]);

  const handleFieldChange = (fieldId, value) => {
    setFieldValues(prev => ({
      ...prev,
      [fieldId]: {
        value: value,
        isExpression: prev[fieldId]?.isExpression || false
      }
    }));
  };

  const handleFieldDoubleClick = (fieldId) => {
    setShowExpressionBuilder(fieldId); // ✅ Open builder for this field
  };

  // ✅ NEW: Handle Expression Save
  const handleExpressionSave = (fieldId, value) => {
    console.log(`💾 Expression saved for ${fieldId}:`, value);
    setFieldValues(prev => ({
      ...prev,
      [fieldId]: {
        value: value,
        isExpression: true
      }
    }));
    setShowExpressionBuilder(null);
  };

  // ✅ NEW: Handle Expression Change
  const handleExpressionChange = (value) => {
    console.log('📝 Expression changed:', value);
    // Optional: update temp state if needed
  };

  const handleConfirm = () => {
    if (creationMethod === 'manual') {
      onConfirm({
        creationMethod: 'manual',
        aiFieldData: null
      });
    } else if (creationMethod === 'ai') {
      onConfirm({
        creationMethod: 'ai',
        aiFieldData: fieldValues
      });
    }
    
    // Reset state after confirm
    setCreationMethod(null);
    setFieldValues({});
    setShowExpressionBuilder(null);
  };

  const handleCancel = () => {
    setCreationMethod(null);
    setFieldValues({});
    setShowExpressionBuilder(null);
    onClose();
  };

  const renderFieldInput = (field) => {
    const fieldValue = fieldValues[field.id]?.value || '';
    const isExpression = fieldValues[field.id]?.isExpression || false;

    switch (field.type) {
      case 'textarea':
        return (
          <div className="relative">
            <textarea
              value={fieldValue}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              onDoubleClick={() => handleFieldDoubleClick(field.id)}
              placeholder={field.placeholder}
              rows={3}
              className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#032D60] resize-none ${
                isExpression ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
              }`}
            />
            {isExpression && (
              <span className="absolute top-2 right-2 text-xs bg-blue-600 text-white px-2 py-0.5 rounded">
                Expression
              </span>
            )}
          </div>
        );

      case 'select':
        return (
          <select
            value={fieldValue}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#032D60]"
          >
            <option value="">{field.placeholder}</option>
            {field.options?.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      default:
        return (
          <div className="relative">
            <input
              type={field.type}
              value={fieldValue}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              onDoubleClick={() => handleFieldDoubleClick(field.id)}
              placeholder={field.placeholder}
              className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#032D60] ${
                isExpression ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
              }`}
            />
            {isExpression && (
              <span className="absolute top-2 right-2 text-xs bg-blue-600 text-white px-2 py-0.5 rounded">
                Expression
              </span>
            )}
          </div>
        );
    }
  };

  if (!isOpen || !section) return null;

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
          className="relative bg-white rounded-lg shadow-xl w-full max-w-3xl transform transition-all max-h-[90vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                Create Section
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {section.name}
              </p>
            </div>
            <button
              onClick={handleCancel}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6">
            {/* Step 1: Choose Creation Method */}
            {!creationMethod && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-4">
                  How would you like to create this section?
                </h4>

                <div className="space-y-3">
                  {/* Manual Option */}
                  <button
                    onClick={() => setCreationMethod('manual')}
                    className="w-full flex items-start p-4 border-2 border-gray-200 rounded-lg hover:border-[#032D60] hover:bg-blue-50 transition-all text-left"
                  >
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0 mr-4">
                      <PenTool className="w-6 h-6 text-[#032D60]" />
                    </div>
                    <div className="flex-1">
                      <h5 className="font-semibold text-gray-900 mb-1">
                        Manual Creation
                      </h5>
                      <p className="text-sm text-gray-600">
                        Add components one by one and fill in content manually using drag & drop
                      </p>
                    </div>
                  </button>

                  {/* AI Option */}
                  <button
                    onClick={() => setCreationMethod('ai')}
                    className="w-full flex items-start p-4 border-2 border-gray-200 rounded-lg hover:border-[#032D60] hover:bg-blue-50 transition-all text-left"
                  >
                    <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0 mr-4">
                      <Wand2 className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h5 className="font-semibold text-gray-900 mb-1">
                        AI Generation
                      </h5>
                      <p className="text-sm text-gray-600">
                        Answer field questions and let AI generate content automatically
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Manual - Just confirm */}
            {creationMethod === 'manual' && (
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <PenTool className="w-8 h-8 text-[#032D60]" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  Manual Creation Selected
                </h4>
                <p className="text-gray-600 mb-6">
                  An empty section will be added to the canvas. You can drag and drop components to build your content.
                </p>
                <button
                  onClick={() => setCreationMethod(null)}
                  className="text-sm text-[#032D60] hover:underline"
                >
                  ← Choose different method
                </button>
              </div>
            )}

            {/* Step 3: AI - Show Fields */}
            {creationMethod === 'ai' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700">
                      Fill in the required information
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                      Double-click any field to use Expression Builder
                    </p>
                  </div>
                  <button
                    onClick={() => setCreationMethod(null)}
                    className="text-sm text-[#032D60] hover:underline"
                  >
                    ← Back
                  </button>
                </div>

                {/* Fields List */}
                {section.fields && section.fields.length > 0 ? (
                  <div className="space-y-4">
                    {section.fields.map((field) => (
                      <div key={field.id}>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {field.label}
                          {field.required && (
                            <span className="text-red-500 ml-1">*</span>
                          )}
                        </label>
                        {renderFieldInput(field)}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>No fields configured for this section yet.</p>
                    <p className="text-sm mt-2">Please use Manual Creation for now.</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
            <Button
              variant="ghost"
              onClick={handleCancel}
            >
              Cancel
            </Button>
            {creationMethod && (
              <Button
                variant="primary"
                onClick={handleConfirm}
                disabled={creationMethod === 'ai' && (!section.fields || section.fields.length === 0)}
              >
                {creationMethod === 'ai' ? (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate with AI
                  </>
                ) : (
                  <>
                    <PenTool className="w-4 h-4 mr-2" />
                    Create Manually
                  </>
                )}
              </Button>
            )}
          </div>

          {/* ✅ Expression Builder Modal (Overlay on top) */}
          {showExpressionBuilder && (
            <div className="absolute inset-0 bg-white rounded-lg z-10 flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
                <h3 className="text-lg font-semibold text-gray-900">
                  Expression Builder - {section.fields?.find(f => f.id === showExpressionBuilder)?.label}
                </h3>
                <button
                  onClick={() => setShowExpressionBuilder(null)}
                  className="p-1 hover:bg-gray-200 rounded transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Expression Builder */}
              <div className="flex-1 overflow-auto p-4">
                <ExpressionBuilder
                  apiBaseUrl="http://localhost:4001"
                  value={fieldValues[showExpressionBuilder]?.value}
                  onChange={handleExpressionChange}
                  onSave={(value) => handleExpressionSave(showExpressionBuilder, value)}
                  showTestPanel={true}
                  placeholder="Click the settings icon to start building field expressions..."
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SectionCreationModal;