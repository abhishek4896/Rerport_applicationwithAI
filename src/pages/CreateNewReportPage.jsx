import React, { useState, useEffect } from 'react';
import { Home, FileText, Save, FolderOpen } from 'lucide-react';
import PageHeader from '../components/shared/PageHeader';
import Button from '../components/ui/Button';
import TemplateSelectionTable from '../components/reports/TemplateSelectionTable';
import ReportDetailsModal from '../components/reports/ReportDetailsModal';
import SectionSelectionModal from '../components/reports/SectionSelectionModal';
import { standardTemplatesConfig, customTemplateIcon } from '../config/templates/standardTemplates.config';

const CreateNewReportPage = ({ onNavigate, notification }) => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [customTemplates, setCustomTemplates] = useState([]);
  
  // ✅ Modal states
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showSectionsModal, setShowSectionsModal] = useState(false);
  
  // ✅ Data for modals
  const [reportDetails, setReportDetails] = useState(null);
  const [templateSections, setTemplateSections] = useState([]);

  // Load custom templates from localStorage
  useEffect(() => {
    loadCustomTemplates();
  }, []);

  const loadCustomTemplates = () => {
    const savedTemplates = localStorage.getItem('emitrix_saved_templates_list');
    if (savedTemplates) {
      const templates = JSON.parse(savedTemplates);
      const formattedTemplates = templates.map(t => ({
        id: t.templateId,
        reportName: t.templateName,
        reportValue: t.templateId,
        description: t.description,
        category: 'Custom',
        icon: customTemplateIcon,
        color: 'gray',
        savedAt: t.savedAt
      }));
      setCustomTemplates(formattedTemplates);
    }
  };

  // Handle template selection
  const handleSelectTemplate = (template) => {
    setSelectedTemplate(template);
  };

  // ✅ Handle Next button - Open Card 1
  const handleNext = () => {
    if (!selectedTemplate) {
      if (notification) {
        notification.warning('Please select a template to continue');
      }
      return;
    }

    // Open Report Details Modal (Card 1)
    setShowDetailsModal(true);
  };

  // ✅ Handle Card 1 Next - Load template and open Card 2
  const handleDetailsNext = (details) => {
    setReportDetails(details);
    setShowDetailsModal(false);
    
    // Load full template data
    const fullTemplate = JSON.parse(
      localStorage.getItem(`emitrix_template_${selectedTemplate.id}`)
    );
    
    if (fullTemplate && fullTemplate.canvasItems) {
      setTemplateSections(fullTemplate.canvasItems);
      setShowSectionsModal(true);
    } else {
      if (notification) {
        notification.error('Failed to load template sections');
      }
    }
  };

  // ✅ Handle Card 2 Next - Navigate to Report Builder
  const handleSectionsNext = (selectedSections) => {
    setShowSectionsModal(false);
    
    // Load full template
    const fullTemplate = JSON.parse(
      localStorage.getItem(`emitrix_template_${selectedTemplate.id}`)
    );
    
    // Prepare data for Report Builder
    const reportData = {
      // Report metadata from Card 1
      reportName: reportDetails.reportName,
      description: reportDetails.description,
      startDate: reportDetails.startDate,
      endDate: reportDetails.endDate,
      status: reportDetails.status,
      active: reportDetails.active,
      
      // Template info
      templateId: selectedTemplate.id,
      templateName: selectedTemplate.reportName,
      templateFramework: fullTemplate.templateFramework,
      templateType: fullTemplate.templateType,
      outputFormat: fullTemplate.outputFormat,
      layoutMode: fullTemplate.layoutMode,
      
      // Selected sections from Card 2
      canvasItems: selectedSections
    };
    
    if (notification) {
      notification.success(`Opening Report Builder for "${reportDetails.reportName}"`);
    }
    
    // Navigate to Report Builder with data
    onNavigate('report-builder', reportData);
  };

  // Handle Cancel button
  const handleCancel = () => {
    onNavigate('dashboard');
  };

  const breadcrumbs = [
    { 
      label: 'Dashboard', 
      icon: Home,
      onClick: () => onNavigate('dashboard') 
    },
    { 
      label: 'Create New Report', 
      icon: FileText 
    }
  ];

  return (
    <div className="p-6">
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <PageHeader
          title="Create New Report"
          subtitle="Select a template to get started"
          breadcrumbs={breadcrumbs}
          onBack={handleCancel}
          showBackButton={true}
        />

        {/* Template Selection */}
        <div className="mt-6">
          {/* ✅ CUSTOM TEMPLATES - ON TOP */}
          {customTemplates.length > 0 && (
            <TemplateSelectionTable
              templates={customTemplates}
              selectedTemplate={selectedTemplate}
              onSelectTemplate={handleSelectTemplate}
              title="Custom Templates"
              icon={Save}
            />
          )}

          {/* No Custom Templates Message */}
          {customTemplates.length === 0 && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Save className="w-5 h-5 text-gray-400" />
                <h3 className="text-lg font-semibold text-gray-500">Custom Templates</h3>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
                <FolderOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 text-sm">
                  No custom templates available. Create one from Template Browser!
                </p>
              </div>
            </div>
          )}

          {/* ❌ STANDARD TEMPLATES - COMMENTED OUT */}
          {/* <TemplateSelectionTable
            templates={standardTemplatesConfig}
            selectedTemplate={selectedTemplate}
            onSelectTemplate={handleSelectTemplate}
            title="Standard Templates"
            icon={FileText}
          /> */}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
          <Button
            variant="ghost"
            size="md"
            onClick={handleCancel}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={handleNext}
            disabled={!selectedTemplate}
          >
            Next →
          </Button>
        </div>

        {/* Selected Template Preview */}
        {selectedTemplate && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-3">
              {selectedTemplate.icon && (
                <selectedTemplate.icon className="w-5 h-5 text-blue-600" />
              )}
              <div>
                <h4 className="font-medium text-blue-900">Selected Template:</h4>
                <p className="text-blue-800 font-semibold">{selectedTemplate.reportName}</p>
                {selectedTemplate.description && (
                  <p className="text-blue-600 text-sm mt-1">{selectedTemplate.description}</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ✅ Report Details Modal (Card 1) */}
      <ReportDetailsModal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        onNext={handleDetailsNext}
        templateName={selectedTemplate?.reportName || ''}
      />

      {/* ✅ Section Selection Modal (Card 2) */}
      <SectionSelectionModal
        isOpen={showSectionsModal}
        onClose={() => setShowSectionsModal(false)}
        onNext={handleSectionsNext}
        sections={templateSections}
        templateName={selectedTemplate?.reportName || ''}
      />
    </div>
  );
};

export default CreateNewReportPage;