import React from 'react';
import { promptOptionsConfig } from '../../config/prompt-builder/promptOptions.config';

const SubsectionPromptCard = ({ 
  subsection, 
  prompt, 
  tone, 
  length, 
  onChange,
  disabled = false 
}) => {
  const handleChange = (field, value) => {
    if (!disabled) { 
      onChange(subsection.id, field, value);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 mb-4">
      {/* Subsection Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-base font-semibold text-gray-900">
            {subsection.id.toUpperCase()}: {subsection.name}
          </h3>
          {subsection.description && (
            <p className="text-xs text-gray-500 mt-1">{subsection.description}</p>
          )}
        </div>
        <span 
          className="w-3 h-3 rounded-full flex-shrink-0" 
          style={{ backgroundColor: subsection.color }}
        />
      </div>

      {/* Prompt Text Area */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Prompt
        </label>
        <textarea
          value={prompt || ''}
          onChange={(e) => handleChange('prompt', e.target.value)}
          placeholder={`Write AI prompt for ${subsection.name}...`}
          rows={4}
          disabled={disabled} // ✅ ADD THIS
          className={`w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#032D60] focus:border-transparent resize-none text-sm ${
            disabled ? 'bg-gray-50 cursor-not-allowed' : '' // ✅ ADD THIS
          }`}
        />
      </div>

      {/* Tone and Length Selectors */}
      <div className="grid grid-cols-2 gap-4">
        {/* Tone */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tone
          </label>
          <select
            value={tone || 'professional'}
            onChange={(e) => handleChange('tone', e.target.value)}
            disabled={disabled} // ✅ ADD THIS
            className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#032D60] focus:border-transparent text-sm ${
              disabled ? 'bg-gray-50 cursor-not-allowed' : '' // ✅ ADD THIS
            }`}
          >
            {promptOptionsConfig.toneOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Length */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Length
          </label>
          <select
            value={length || 'detailed'}
            onChange={(e) => handleChange('length', e.target.value)}
            disabled={disabled} // ✅ ADD THIS
            className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#032D60] focus:border-transparent text-sm ${
              disabled ? 'bg-gray-50 cursor-not-allowed' : '' // ✅ ADD THIS
            }`}
          >
            {promptOptionsConfig.lengthOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default SubsectionPromptCard;