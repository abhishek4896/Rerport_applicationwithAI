import React, { useState, useEffect } from 'react';
import { FileStack } from 'lucide-react';
import TemplateCard from './TemplateCard';
import { customTemplateIcon } from '../../config/templates/standardTemplates.config';

const CustomTemplates = ({ onBrowse }) => {
  const [customTemplates, setCustomTemplates] = useState([]);

  useEffect(() => {
    loadCustomTemplates();
  }, []);

  const loadCustomTemplates = () => {
    try {
      const savedList = localStorage.getItem('emitrix_saved_templates_list');
      if (savedList) {
        const templates = JSON.parse(savedList);
        setCustomTemplates(templates);
      }
    } catch (error) {
      console.error('Error loading custom templates:', error);
    }
  };

  return (
    <div>
      {/* Section Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Custom Templates
        </h2>
        <p className="text-gray-600">
          Your personalized templates created from standard templates
        </p>
      </div>

      {/* Templates Grid or Empty State */}
      {customTemplates.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {customTemplates.map((template) => (
            <TemplateCard
              key={template.id}
              icon={customTemplateIcon}
              reportName={template.templateName}
              description={template.description || 'Custom template'}
              category="Custom"
              color="gray"
              createdAt={template.savedAt}
              isCustom={true}
              onBrowse={() => onBrowse(template)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <FileStack className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            No Custom Templates Yet
          </h3>
          <p className="text-gray-600 mb-4">
            Create your first custom template from a standard template
          </p>
        </div>
      )}
    </div>
  );
};

export default CustomTemplates;