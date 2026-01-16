import React from 'react';
import { FileText } from 'lucide-react';

const TemplateSelectionTable = ({ 
  templates, 
  selectedTemplate, 
  onSelectTemplate,
  title,
  icon: Icon = FileText 
}) => {
  if (!templates || templates.length === 0) {
    return null;
  }

  return (
    <div className="mb-6">
      {/* Section Title */}
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-5 h-5 text-[#032D60]" />
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <span className="text-sm text-gray-500">({templates.length})</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Template Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                Select
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {templates.map((template) => {
              const isSelected = selectedTemplate?.id === template.id;
              const TemplateIcon = template.icon || FileText;
              
              return (
                <tr 
                  key={template.id}
                  className={`
                    transition-colors cursor-pointer
                    ${isSelected 
                      ? 'bg-blue-50 hover:bg-blue-100' 
                      : 'hover:bg-gray-50'
                    }
                  `}
                  onClick={() => onSelectTemplate(template)}
                >
                  {/* Template Name */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-[#032D60] to-[#5932EA] rounded-lg flex items-center justify-center flex-shrink-0">
                        <TemplateIcon className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">
                          {template.reportName}
                        </div>
                        {template.description && (
                          <div className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                            {template.description}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {template.category}
                    </span>
                  </td>

                  {/* Select Radio */}
                  <td className="px-6 py-4 text-center">
                    <input
                      type="radio"
                      name="template-selection"
                      checked={isSelected}
                      onChange={() => onSelectTemplate(template)}
                      className="w-4 h-4 text-[#032D60] focus:ring-[#032D60] cursor-pointer"
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TemplateSelectionTable;