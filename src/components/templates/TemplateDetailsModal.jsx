import React, { useState } from 'react';
import { X } from 'lucide-react';
// import Modal from '../ui/Modal';
import Button from '../ui/Button';

const TemplateDetailsModal = ({ 
  isOpen, 
  onClose, 
  template,
  onSubmit 
}) => {
  const [formData, setFormData] = useState({
    templateName: '',
    description: '',
    outputFormat: 'pdf'
  });

  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user types
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.templateName.trim()) {
      newErrors.templateName = 'Template name is required';
    } else if (formData.templateName.trim().length < 3) {
      newErrors.templateName = 'Template name must be at least 3 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      const templateData = {
        ...formData,
        templateFramework: template.reportValue,
        templateType: template.id,
        baseTemplate: template.reportName
      };
      onSubmit(templateData);
    }
  };

  const handleCancel = () => {
    setFormData({
      templateName: '',
      description: '',
      outputFormat: 'pdf'
    });
    setErrors({});
    onClose();
  };

  if (!isOpen || !template) return null;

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
          className="relative bg-white rounded-lg shadow-xl w-full max-w-lg transform transition-all"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                Create New Template
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Based on {template.reportName}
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
          <div className="p-6 space-y-5">
            {/* Template Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name of New Template <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.templateName}
                onChange={(e) => handleChange('templateName', e.target.value)}
                placeholder="Enter template name"
                className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 
                  ${errors.templateName 
                    ? 'border-red-300 focus:ring-red-200' 
                    : 'border-gray-300 focus:ring-[#032D60] focus:border-[#032D60]'
                  }`}
              />
              {errors.templateName && (
                <p className="text-red-500 text-sm mt-1">{errors.templateName}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Enter template description"
                rows={4}
                className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 resize-none
                  ${errors.description 
                    ? 'border-red-300 focus:ring-red-200' 
                    : 'border-gray-300 focus:ring-[#032D60] focus:border-[#032D60]'
                  }`}
              />
              {errors.description && (
                <p className="text-red-500 text-sm mt-1">{errors.description}</p>
              )}
            </div>

            {/* Template Framework (Read-only) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Template Framework
              </label>
              <input
                type="text"
                value={template.reportName}
                readOnly
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
              />
              <p className="text-xs text-gray-500 mt-1">
                This field is automatically set based on the selected template
              </p>
            </div>

            {/* Output Format */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Final Output Format <span className="text-red-500">*</span>
              </label>
              <div className="space-y-2">
                {/* PDF Option */}
                <label className="flex items-center p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="outputFormat"
                    value="pdf"
                    checked={formData.outputFormat === 'pdf'}
                    onChange={(e) => handleChange('outputFormat', e.target.value)}
                    className="w-4 h-4 text-[#032D60] focus:ring-[#032D60]"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">PDF Document</span>
                </label>

                {/* Word Option */}
                <label className="flex items-center p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="outputFormat"
                    value="docx"
                    checked={formData.outputFormat === 'docx'}
                    onChange={(e) => handleChange('outputFormat', e.target.value)}
                    className="w-4 h-4 text-[#032D60] focus:ring-[#032D60]"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">Word Document (.docx)</span>
                </label>

                {/* Excel Option */}
                <label className="flex items-center p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="outputFormat"
                    value="xlsx"
                    checked={formData.outputFormat === 'xlsx'}
                    onChange={(e) => handleChange('outputFormat', e.target.value)}
                    className="w-4 h-4 text-[#032D60] focus:ring-[#032D60]"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">Excel Spreadsheet (.xlsx)</span>
                </label>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50">
            <Button
              variant="ghost"
              onClick={handleCancel}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSubmit}
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateDetailsModal;