import React, { useState, useEffect } from 'react';
import { Home, Wand2, Plus, Filter } from 'lucide-react';
import PageHeader from '../components/shared/PageHeader';
import Button from '../components/ui/Button';
import PromptsTable from '../components/prompt-builder/PromptsTable';
import { standardTemplatesConfig } from '../config/templates/standardTemplates.config';

const PromptBuilderListPage = ({ onNavigate, notification }) => {
  const [prompts, setPrompts] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState('all');

  useEffect(() => {
    loadPrompts();
  }, []);

  const loadPrompts = () => {
    const savedPrompts = localStorage.getItem('emitrix_prompt_builders');
    if (savedPrompts) {
      setPrompts(JSON.parse(savedPrompts));
    }
  };

  // Filter prompts
  const filteredPrompts = prompts.filter(prompt => {
    if (selectedTemplate === 'all') return true;
    return prompt.templateId === selectedTemplate;
  });

  // Handle create new
  const handleCreateNew = () => {
    onNavigate('prompt-builder-form', { mode: 'create' });
  };

  // Handle view
  const handleView = (prompt) => {
    onNavigate('prompt-builder-form', { mode: 'view', promptData: prompt });
  };

  // Handle edit
  const handleEdit = (prompt) => {
    onNavigate('prompt-builder-form', { mode: 'edit', promptData: prompt });
  };

  // Handle delete
  const handleDelete = (prompt) => {
    if (window.confirm(`Are you sure you want to delete "${prompt.name}"?`)) {
      const updatedPrompts = prompts.filter(p => p.id !== prompt.id);
      setPrompts(updatedPrompts);
      localStorage.setItem('emitrix_prompt_builders', JSON.stringify(updatedPrompts));
      
      if (notification) {
        notification.success('Prompt deleted successfully');
      }
    }
  };

  const breadcrumbs = [
    { 
      label: 'Dashboard', 
      icon: Home,
      onClick: () => onNavigate('dashboard') 
    },
    { 
      label: 'ECO-AI',
      onClick: () => onNavigate('dashboard')
    },
    { 
      label: 'Prompt Builder', 
      icon: Wand2 
    }
  ];

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <PageHeader
          title="Prompt Builder"
          subtitle="Manage your AI prompt templates"
          breadcrumbs={breadcrumbs}
          onBack={() => onNavigate('dashboard')}
          showBackButton={true}
        />

        {/* Filter and Create Button */}
        <div className="flex items-center justify-between gap-4 mb-6 mt-6">
          {/* Template Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={selectedTemplate}
              onChange={(e) => setSelectedTemplate(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#032D60] focus:border-transparent"
            >
              <option value="all">All Templates</option>
              {standardTemplatesConfig.map(template => (
                <option key={template.id} value={template.id}>
                  {template.reportName}
                </option>
              ))}
            </select>
          </div>

          {/* Create Button */}
          <Button
            variant="primary"
            size="md"
            onClick={handleCreateNew}
          >
            <Plus className="w-4 h-4 mr-2" />
            Create New Prompt
          </Button>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing <span className="font-medium text-gray-900">{filteredPrompts.length}</span> of{' '}
            <span className="font-medium text-gray-900">{prompts.length}</span> prompts
          </p>
        </div>

        {/* Prompts Table */}
        <PromptsTable
          prompts={filteredPrompts}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default PromptBuilderListPage;