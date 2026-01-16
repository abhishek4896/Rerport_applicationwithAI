import React, { useState, useEffect } from 'react';
import { Home, FileText, Eye, Save, Sparkles } from 'lucide-react';
import { useReportBuilder } from '../hooks/useReportBuilder';
import { brsrSectionsConfig, getBRSRSubsectionById } from '../config/templates/brsrSections.config';
import TemplateBuilderLayout from '../components/template-builder/TemplateBuilderLayout';
import PageHeader from '../components/shared/PageHeader';
import Button from '../components/ui/Button';
import SectionCreationModal from '../components/template-builder/SectionCreationModal';
import PreviewModal from '../components/template-builder/preview/PreviewModal';
import ConfirmationModal from '../components/ui/ConfirmationModal';
import PromptFileSelectionModal from '../components/reports/PromptFileSelectionModal'; // ✅ NEW

// Import sidebar components
import LeftSidebar from '../components/template-builder/left-sidebar/LeftSidebar';
import Canvas from '../components/template-builder/canvas/Canvas';
import RightSidebar from '../components/template-builder/right-sidebar/RightSidebar';

// ✅ NEW: Import helper
import { getSystemPrompt } from '../config/ai-prompts/systemPrompts.config';

const ReportBuilderPage = ({ 
  onNavigate, 
  notification,
  reportData
}) => {
  const {
    reportMetadata,
    canvasItems,
    selectedItem,
    selectedItemId,
    layoutMode,
    addSection,
    removeSection,
    updateSection,
    addComponent,
    removeComponent,
    updateComponent,
    reorderCanvasItems,
    setSelectedItemId,
    changeLayout,
    getReportData,
    setReportMetadata 
  } = useReportBuilder(reportData);

  const [isSaving, setIsSaving] = useState(false);
  const [showCreationModal, setShowCreationModal] = useState(false);
  const [pendingSection, setPendingSection] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showConfirmLeave, setShowConfirmLeave] = useState(false);
  const [isGeneratingAll, setIsGeneratingAll] = useState(false);
  const [showPromptFileModal, setShowPromptFileModal] = useState(false); // ✅ NEW

  // Track changes to canvas items
  useEffect(() => {
    if (canvasItems.length > 0) {
      setHasUnsavedChanges(true);
    }
  }, [canvasItems]);

  // Handle back with confirmation modal
  const handleBack = () => {
    if (hasUnsavedChanges) {
      setShowConfirmLeave(true);
    } else {
      onNavigate('existing-reports');
    }
  };

  // Confirm leave without saving
  const handleConfirmLeave = () => {
    onNavigate('existing-reports');
  };

  // UPDATE report metadata
  const handleUpdateReport = (updates) => {
    setReportMetadata(prev => ({
      ...prev,
      ...updates
    }));
    setHasUnsavedChanges(true);
  };

  // Handle Preview
  const handlePreview = () => {
    setShowPreview(true);
  };

  // Handle section drop (show modal first)
  const handleSectionDrop = (subsection) => {
    setPendingSection(subsection);
    setShowCreationModal(true);
  };

  // Confirm section creation
  const handleSectionCreationConfirm = (options) => {
    if (pendingSection) {
      const sectionData = {
        sectionId: pendingSection.sectionId,
        sectionName: pendingSection.sectionName,
        sectionColor: pendingSection.sectionColor,
        creationMethod: options.creationMethod,
        aiFieldData: options.aiFieldData
      };

      addSection(pendingSection, sectionData);
      setHasUnsavedChanges(true);
      
      if (notification) {
        if (options.creationMethod === 'ai') {
          notification.success(`${pendingSection.name} generated with AI`);
        } else {
          notification.success(`${pendingSection.name} added to canvas`);
        }
      }
    }

    setShowCreationModal(false);
    setPendingSection(null);
  };

  // Handle drag and drop
  const handleDragEnd = (result) => {
    const { source, destination, draggableId, type } = result;

    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    if (type === 'SECTION') {
      if (source.droppableId === 'sections-list' && destination.droppableId === 'canvas') {
        const subsectionId = draggableId.replace('section-', '');
        const subsection = getBRSRSubsectionById(subsectionId);
        
        if (subsection) {
          handleSectionDrop(subsection);
        }
      }
      else if (source.droppableId === 'canvas' && destination.droppableId === 'canvas') {
        reorderCanvasItems(source.index, destination.index);
        setHasUnsavedChanges(true);
      }
    }

    if (type === 'COMPONENT') {
      if (destination.droppableId.startsWith('section-')) {
        const sectionId = destination.droppableId.replace('section-', '');
        const componentType = draggableId.replace('component-', '');
        
        const sectionExists = canvasItems.find(item => item.id === sectionId);
        
        if (sectionExists) {
          addComponent(sectionId, componentType);
          setHasUnsavedChanges(true);
          
          if (notification) {
            notification.success(`${componentType} component added`);
          }
        }
      } else {
        if (notification) {
          notification.warning('Please drop components inside a section');
        }
      }
    }

    if (type === 'LAYOUT' && destination.droppableId === 'canvas') {
      const layout = draggableId.replace('layout-', '');
      changeLayout(layout);
      setHasUnsavedChanges(true);
      
      if (notification) {
        notification.info(`Layout changed to ${layout}`);
      }
    }
  };

  // ✅ NEW: Handle Generate with AI (Open Modal)
  const handleGenerateWithAI = () => {
    setShowPromptFileModal(true);
  };

  // ✅ NEW: Apply Prompt File to All Components
  const handleApplyPromptFile = (promptFileId) => {
    setIsGeneratingAll(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const timestamp = new Date().toISOString();
      let updatedCount = 0;
      
      // Update ALL text components in ALL sections
      canvasItems.forEach((section) => {
        // Get system prompt for this subsection
        const systemPrompt = getSystemPrompt(promptFileId, section.subsectionId);
        
        section.components.forEach((comp) => {
          if (comp.type === 'text') {
            updateComponent(section.id, comp.id, {
              aiGenerated: true,
              system_prompt: systemPrompt,
              system_prompt_source: promptFileId,
              user_prompt: null,
              aiGeneratedAt: timestamp
            });
            updatedCount++;
          }
        });
      });
      
      setIsGeneratingAll(false);
      setHasUnsavedChanges(true);
      
      if (notification) {
        notification.success(`${updatedCount} text components marked for AI generation!`);
      }
    }, 2000);
  };

  // Save report
  const handleSave = () => {
    setIsSaving(true);
    
    try {
      const data = getReportData();
      
      // Save to reports list (metadata only)
      const existingReports = JSON.parse(localStorage.getItem('emitrix_saved_reports') || '[]');
      const updatedReports = [...existingReports, {
        id: data.id,
        reportId: data.reportId,
        reportName: data.reportName,
        description: data.description,
        templateName: data.templateName,
        status: data.status,
        active: data.active,
        startDate: data.startDate,
        endDate: data.endDate,
        outputFormat: data.outputFormat,
        createdAt: data.createdAt,
        savedAt: data.savedAt
      }];
      
      localStorage.setItem('emitrix_saved_reports', JSON.stringify(updatedReports));
      
      // Save full report data
      localStorage.setItem(`emitrix_report_${data.reportId}`, JSON.stringify(data));
      
      setHasUnsavedChanges(false);
      
      if (notification) {
        notification.success('Report saved successfully!');
      }
      
      setTimeout(() => {
        onNavigate('existing-reports');
      }, 1500);
    } catch (error) {
      console.error('Error saving report:', error);
      if (notification) {
        notification.error('Failed to save report');
      }
    } finally {
      setIsSaving(false);
    }
  };

  const breadcrumbs = [
    { 
      label: 'Dashboard', 
      icon: Home,
      onClick: () => onNavigate('dashboard') 
    },
    { 
      label: 'Reports', 
      onClick: () => onNavigate('existing-reports')
    },
    { 
      label: 'Report Builder', 
      icon: FileText 
    }
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <PageHeader
            title={reportMetadata.reportName || 'Report Builder'}
            subtitle={`${reportMetadata.templateName} • ${reportMetadata.status}`}
            breadcrumbs={breadcrumbs}
            onBack={handleBack}
            showBackButton={true}
          />
          
          <div className="flex items-center gap-3">
            {/* ✅ Generate with AI Button */}
            <Button
              variant="outline"
              size="md"
              onClick={handleGenerateWithAI}
              disabled={isGeneratingAll || canvasItems.length === 0}
            >
              {isGeneratingAll ? (
                <>
                  <div className="w-4 h-4 border-2 border-[#032D60] border-t-transparent rounded-full animate-spin mr-2"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate with AI
                </>
              )}
            </Button>

            <Button
              variant="outline"
              size="md"
              onClick={handlePreview}
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            
            <Button
              variant="primary"
              size="md"
              onClick={handleSave}
              disabled={isSaving || canvasItems.length === 0}
            >
              <Save className="w-4 h-4 mr-2" />
              {isSaving ? 'Saving...' : 'Save Report'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <TemplateBuilderLayout
        leftSidebar={
          <LeftSidebar
            sections={brsrSectionsConfig.sections}
            layoutMode={layoutMode}
          />
        }
        canvas={
          <Canvas
            canvasItems={canvasItems}
            selectedItemId={selectedItemId}
            layoutMode={layoutMode}
            onSelectItem={setSelectedItemId}
            onRemoveSection={(id) => {
              removeSection(id);
              setHasUnsavedChanges(true);
            }}
            onRemoveComponent={(sectionId, compId) => {
              removeComponent(sectionId, compId);
              setHasUnsavedChanges(true);
            }}
            onUpdateComponent={(sectionId, compId, updates) => {
              updateComponent(sectionId, compId, updates);
              setHasUnsavedChanges(true);
            }}
          />
        }
        rightSidebar={
          <RightSidebar
            templateMetadata={reportMetadata}
            selectedItem={selectedItem}
            onUpdateSection={(id, updates) => {
              updateSection(id, updates);
              setHasUnsavedChanges(true);
            }}
            onUpdateTemplate={handleUpdateReport}
          />
        }
        onDragEnd={handleDragEnd}
      />

      {/* Section Creation Modal */}
      <SectionCreationModal
        isOpen={showCreationModal}
        onClose={() => {
          setShowCreationModal(false);
          setPendingSection(null);
        }}
        section={pendingSection}
        onConfirm={handleSectionCreationConfirm}
      />

      {/* Preview Modal */}
      {showPreview && (
        <PreviewModal
          templateData={getReportData()}
          onClose={() => setShowPreview(false)}
        />
      )}

      {/* Confirmation Modal for Unsaved Changes */}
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

      {/* ✅ NEW: Prompt File Selection Modal */}
      <PromptFileSelectionModal
        isOpen={showPromptFileModal}
        onClose={() => setShowPromptFileModal(false)}
        onApply={handleApplyPromptFile}
      />
    </div>
  );
};

export default ReportBuilderPage;