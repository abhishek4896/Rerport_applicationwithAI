import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, RotateCcw, Wand2 } from 'lucide-react';
import Button from '../components/ui/Button';
import SubsectionPromptCard from '../components/prompt-builder/SubsectionPromptCard';
import ConfirmationModal from '../components/ui/ConfirmationModal';
import { standardTemplatesConfig } from '../config/templates/standardTemplates.config';
import { brsrSectionsConfig } from '../config/templates/brsrSections.config';

const PromptBuilderFormPage = ({ onNavigate, notification, pageData }) => {
  const mode = pageData?.mode || 'create'; // 'create', 'edit', 'view'
  const existingPrompt = pageData?.promptData || null;

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    templateId: 'brsr'
  });

  const [subsectionPrompts, setSubsectionPrompts] = useState({});
  const [allSubsections, setAllSubsections] = useState([]);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showConfirmLeave, setShowConfirmLeave] = useState(false);
  const [errors, setErrors] = useState({});

  // Load data on mount
  useEffect(() => {
    if (mode === 'edit' || mode === 'view') {
      // Load existing prompt data
      setFormData({
        name: existingPrompt.name,
        description: existingPrompt.description || '',
        templateId: existingPrompt.templateId
      });

      // Load subsection prompts
      const loadedPrompts = {};
      existingPrompt.subsectionPrompts.forEach(sp => {
        loadedPrompts[sp.subsectionId] = {
          prompt: sp.prompt,
          tone: sp.tone,
          length: sp.length
        };
      });
      setSubsectionPrompts(loadedPrompts);
      
      loadSubsections(existingPrompt.templateId);
    } else {
      // Create mode - initialize
      loadSubsections('brsr');
    }
  }, [mode, existingPrompt]);

  // Load subsections based on template
  const loadSubsections = (templateId) => {
    if (templateId === 'brsr') {
      const subsections = [];
      brsrSectionsConfig.sections.forEach(section => {
        section.subsections.forEach(subsection => {
          subsections.push({
            id: subsection.id,
            name: subsection.name,
            description: subsection.description,
            color: section.color,
            sectionName: section.name
          });
        });
      });
      setAllSubsections(subsections);
      
      // Initialize empty prompts if create mode
      if (mode === 'create') {
        const initialPrompts = {};
        subsections.forEach(sub => {
          initialPrompts[sub.id] = {
            prompt: '',
            tone: 'professional',
            length: 'detailed'
          };
        });
        setSubsectionPrompts(initialPrompts);
      }
    } else {
      setAllSubsections([]);
      setSubsectionPrompts({});
    }
  };

  // Handle form field change
  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setHasUnsavedChanges(true);
    
    // Clear error
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }

    // If template changed, reload subsections
    if (field === 'templateId') {
      loadSubsections(value);
    }
  };

  // Handle prompt change
  const handlePromptChange = (subsectionId, field, value) => {
    setSubsectionPrompts(prev => ({
      ...prev,
      [subsectionId]: {
        ...prev[subsectionId],
        [field]: value
      }
    }));
    setHasUnsavedChanges(true);
  };

  // Validate form
  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Prompt name is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle save
  const handleSave = () => {
    if (!validate()) {
      if (notification) {
        notification.error('Please fill in all required fields');
      }
      return;
    }

    const template = standardTemplatesConfig.find(t => t.id === formData.templateId);
    
    const promptBuilderData = {
      id: mode === 'edit' ? existingPrompt.id : `prompt_builder_${Date.now()}`,
      name: formData.name,
      description: formData.description,
      templateId: formData.templateId,
      templateName: template.reportName,
      subsectionPrompts: allSubsections.map(subsection => ({
        subsectionId: subsection.id,
        subsectionName: subsection.name,
        sectionName: subsection.sectionName,
        prompt: subsectionPrompts[subsection.id]?.prompt || '',
        tone: subsectionPrompts[subsection.id]?.tone || 'professional',
        length: subsectionPrompts[subsection.id]?.length || 'detailed'
      })),
      savedAt: mode === 'edit' ? existingPrompt.savedAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Save to localStorage
    const existingPrompts = JSON.parse(localStorage.getItem('emitrix_prompt_builders') || '[]');
    
    let updatedPrompts;
    if (mode === 'edit') {
      updatedPrompts = existingPrompts.map(p => 
        p.id === promptBuilderData.id ? promptBuilderData : p
      );
    } else {
      updatedPrompts = [...existingPrompts, promptBuilderData];
    }
    
    localStorage.setItem('emitrix_prompt_builders', JSON.stringify(updatedPrompts));

    if (notification) {
      notification.success(
        mode === 'edit' 
          ? `Prompt "${formData.name}" updated successfully!`
          : `Prompt "${formData.name}" created successfully!`
      );
    }

    setHasUnsavedChanges(false);
    
    // Navigate back
    setTimeout(() => {
      onNavigate('prompt-builder');
    }, 500);
  };

  // Handle reset
  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all prompts?')) {
      const initialPrompts = {};
      allSubsections.forEach(sub => {
        initialPrompts[sub.id] = {
          prompt: '',
          tone: 'professional',
          length: 'detailed'
        };
      });
      setSubsectionPrompts(initialPrompts);
      setHasUnsavedChanges(true);
    }
  };

  // Handle back
  const handleBack = () => {
    if (hasUnsavedChanges && mode !== 'view') {
      setShowConfirmLeave(true);
    } else {
      onNavigate('prompt-builder');
    }
  };

  // Confirm leave
  const handleConfirmLeave = () => {
    onNavigate('prompt-builder');
  };

  // Check if any prompts are filled
  const hasAnyPrompts = () => {
    return Object.values(subsectionPrompts).some(p => p.prompt && p.prompt.trim() !== '');
  };

  // Count filled prompts
  const filledCount = Object.values(subsectionPrompts).filter(p => p.prompt && p.prompt.trim()).length;

  const isViewMode = mode === 'view';
  const pageTitle = mode === 'create' ? 'Create New Prompt' : mode === 'edit' ? 'Edit Prompt' : 'View Prompt';

  return (
    <div className="p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header with Actions */}
        <div className="flex items-center justify-between mb-6">
          {/* Left: Back Button + Title */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="font-medium">Back to Prompts</span>
            </button>
          </div>

          {/* Right: Action Buttons */}
          {!isViewMode && (
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="md"
                onClick={handleReset}
                disabled={!hasAnyPrompts()}
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset All
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={handleSave}
              >
                <Save className="w-4 h-4 mr-2" />
                Save Prompt
              </Button>
            </div>
          )}
        </div>

        {/* Page Title */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-[#032D60]">{pageTitle}</h1>
          <p className="text-gray-600 mt-1">
            {isViewMode 
              ? 'View your prompt configuration'
              : 'Create custom AI prompts for each section'
            }
          </p>
        </div>

        {/* Form Fields */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="grid grid-cols-1 gap-5">
            {/* Prompt Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prompt Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleFormChange('name', e.target.value)}
                placeholder="e.g., Q4 2024 Prompts"
                disabled={isViewMode}
                className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 ${
                  isViewMode 
                    ? 'bg-gray-50 cursor-not-allowed'
                    : errors.name
                      ? 'border-red-300 focus:ring-red-200'
                      : 'border-gray-300 focus:ring-[#032D60] focus:border-[#032D60]'
                }`}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description <span className="text-gray-400 text-xs">(Optional)</span>
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleFormChange('description', e.target.value)}
                placeholder="Brief description of this prompt set..."
                rows={2}
                disabled={isViewMode}
                className={`w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#032D60] focus:border-transparent resize-none ${
                  isViewMode ? 'bg-gray-50 cursor-not-allowed' : ''
                }`}
              />
            </div>

            {/* Template Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Template
              </label>
              <select
                value={formData.templateId}
                onChange={(e) => handleFormChange('templateId', e.target.value)}
                disabled={isViewMode || mode === 'edit'}
                className={`w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#032D60] focus:border-transparent ${
                  isViewMode || mode === 'edit' ? 'bg-gray-50 cursor-not-allowed' : ''
                }`}
              >
                {standardTemplatesConfig.map(template => (
                  <option key={template.id} value={template.id}>
                    {template.reportName}
                  </option>
                ))}
              </select>
              {(isViewMode || mode === 'edit') && (
                <p className="text-xs text-gray-500 mt-1">
                  Template cannot be changed after creation
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Section Prompts */}
        {allSubsections.length > 0 ? (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-[#032D60]" />
                Section Prompts ({allSubsections.length} sections)
              </h2>
              <span className="text-sm text-gray-500">
                {filledCount} / {allSubsections.length} filled
              </span>
            </div>

            {allSubsections.map(subsection => (
              <SubsectionPromptCard
                key={subsection.id}
                subsection={subsection}
                prompt={subsectionPrompts[subsection.id]?.prompt}
                tone={subsectionPrompts[subsection.id]?.tone}
                length={subsectionPrompts[subsection.id]?.length}
                onChange={handlePromptChange}
                disabled={isViewMode}
              />
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
            <Wand2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Template Not Available
            </h3>
            <p className="text-gray-600">
              Prompt builder is currently available only for BRSR Template.
            </p>
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={showConfirmLeave}
        onClose={() => setShowConfirmLeave(false)}
        onConfirm={handleConfirmLeave}
        title="Unsaved Changes"
        message="You have unsaved changes. Are you sure you want to leave without saving?"
        confirmText="Leave Anyway"
        cancelText="Cancel"
        type="warning"
      />
    </div>
  );
};

export default PromptBuilderFormPage;