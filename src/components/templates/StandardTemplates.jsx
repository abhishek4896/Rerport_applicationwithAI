import React from 'react';
import TemplateCard from './TemplateCard';
import { standardTemplatesConfig } from '../../config/templates/standardTemplates.config';

const StandardTemplates = ({ onBrowse }) => {
  return (
    <div>
      {/* Section Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Standard Templates
        </h2>
        <p className="text-gray-600">
          Professional, pre-built templates for compliance and reporting
        </p>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {standardTemplatesConfig.map((template) => (
          <TemplateCard
            key={template.id}
            icon={template.icon}
            reportName={template.reportName}
            description={template.description}
            category={template.category}
            color={template.color}
            onBrowse={() => onBrowse(template)}
          />
        ))}
      </div>
    </div>
  );
};

export default StandardTemplates;