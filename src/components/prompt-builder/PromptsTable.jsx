import React from 'react';
import { Wand2, Calendar } from 'lucide-react';
import PromptActionsDropdown from './PromptActionsDropdown';

const PromptsTable = ({ prompts, onView, onEdit, onDelete }) => {
  if (prompts.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
        <Wand2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No prompts found</h3>
        <p className="text-gray-600">Create your first prompt to see it here</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* ✅ REMOVE overflow-x-auto from here */}
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Table Header */}
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Prompt Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Template
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Created
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                Actions
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-gray-200">
            {prompts.map(prompt => (
              <tr key={prompt.id} className="hover:bg-gray-50 transition-colors">
                {/* Prompt Name */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-[#032D60] to-[#5932EA] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Wand2 className="w-4 h-4 text-white" />
                    </div>
                    <div className="min-w-0"> {/* ✅ ADD min-w-0 for text truncation */}
                      <div className="font-medium text-gray-900">{prompt.name}</div>
                      {prompt.description && (
                        <div className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                          {prompt.description}
                        </div>
                      )}
                    </div>
                  </div>
                </td>

                {/* Template */}
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 whitespace-nowrap">
                    {prompt.templateName}
                  </span>
                </td>

                {/* Created Date */}
                <td className="px-6 py-4 whitespace-nowrap"> {/* ✅ ADD whitespace-nowrap */}
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4 flex-shrink-0" />
                    <span>{new Date(prompt.savedAt).toLocaleDateString()}</span>
                  </div>
                </td>

                {/* Actions */}
                <td className="px-6 py-4 text-center relative"> {/* ✅ ADD relative */}
                  <PromptActionsDropdown
                    prompt={prompt}
                    onView={onView}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PromptsTable;