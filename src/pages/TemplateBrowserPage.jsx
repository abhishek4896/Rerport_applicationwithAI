import React, { useState, useEffect } from 'react';
import { Home, FileText, Search, Filter } from 'lucide-react';
import PageHeader from '../components/shared/PageHeader';
import StandardTemplates from '../components/templates/StandardTemplates';
import CustomTemplates from '../components/templates/CustomTemplates';
import TemplateDetailsModal from '../components/templates/TemplateDetailsModal';

const TemplateBrowserPage = ({ onNavigate, notification }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const handleBrowseStandard = (template) => {
    console.log('Browse standard template:', template);
    setSelectedTemplate(template);
    setShowModal(true);
  };

  const handleBrowseCustom = (template) => {
    console.log('Browse custom template:', template);
    if (notification) {
      notification.info(`Opening ${template.templateName}...`);
    }
  };

  // FIXED: Handle modal submit
  const handleModalSubmit = (formData) => {
    console.log('✅ Modal submitted with data:', formData);
    
    // Navigate to builder with combined data
    onNavigate('template-builder', {
      templateName: formData.templateName,
      description: formData.description,
      templateFramework: formData.templateFramework,
      templateType: formData.templateType,
      baseTemplate: formData.baseTemplate,
      outputFormat: formData.outputFormat
    });
    
    setShowModal(false);
    setSelectedTemplate(null);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedTemplate(null);
  };

  const breadcrumbs = [
    { 
      label: 'Dashboard', 
      icon: Home,
      onClick: () => onNavigate('dashboard') 
    },
    { 
      label: 'Templates', 
      icon: FileText 
    }
  ];

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        <PageHeader
          title="Template Browser"
          subtitle="Browse and select templates for your sustainability reports"
          breadcrumbs={breadcrumbs}
          onBack={() => onNavigate('dashboard')}
          showBackButton={true}
        />

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6 mt-6">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#032D60] focus:border-transparent"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#032D60] focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="sustainability">Sustainability</option>
                <option value="financial">Financial</option>
                <option value="compliance">Compliance</option>
              </select>
            </div>
          </div>
        </div>

        {/* Standard Templates Section */}
        <div className="mb-12">
          <StandardTemplates 
            onBrowse={handleBrowseStandard}
            searchTerm={searchTerm}
            selectedCategory={selectedCategory}
          />
        </div>

        {/* Custom Templates Section */}
        <div>
          <CustomTemplates 
            onBrowse={handleBrowseCustom}
            searchTerm={searchTerm}
          />
        </div>
      </div>

      {/* ✅ FIXED: Use onSubmit instead of onConfirm */}
      {showModal && selectedTemplate && (
        <TemplateDetailsModal
          isOpen={showModal}
          onClose={handleModalClose}
          onSubmit={handleModalSubmit}
          template={selectedTemplate}
        />
      )}
    </div>
  );
};

export default TemplateBrowserPage;