import React, { useState, useEffect } from 'react';
import { Home, FileText, Eye, Save } from 'lucide-react';
import { useTemplateBuilder } from '../hooks/useTemplateBuilder';
import { brsrSectionsConfig, getBRSRSubsectionById } from '../config/templates/brsrSections.config';
import TemplateBuilderLayout from '../components/template-builder/TemplateBuilderLayout';
import PageHeader from '../components/shared/PageHeader';
import Button from '../components/ui/Button';
import SectionCreationModal from '../components/template-builder/SectionCreationModal';
import PreviewModal from '../components/template-builder/preview/PreviewModal';
import ConfirmationModal from '../components/ui/ConfirmationModal';

// Import sidebar components
import LeftSidebar from '../components/template-builder/left-sidebar/LeftSidebar';
import Canvas from '../components/template-builder/canvas/Canvas';
import RightSidebar from '../components/template-builder/right-sidebar/RightSidebar';

const TemplateBuilderPage = ({ 
  onNavigate, 
  notification,
  templateData 
}) => {
  const {
    templateMetadata,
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
    getTemplateData,
    setTemplateMetadata 
  } = useTemplateBuilder(templateData);

  const [isSaving, setIsSaving] = useState(false);
  const [showCreationModal, setShowCreationModal] = useState(false);
  const [pendingSection, setPendingSection] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showConfirmLeave, setShowConfirmLeave] = useState(false);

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
      onNavigate('template-browser');
    }
  };

  // Confirm leave without saving
  const handleConfirmLeave = () => {
    onNavigate('template-browser');
  };

  // UPDATE template metadata
  const handleUpdateTemplate = (updates) => {
    setTemplateMetadata(prev => ({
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

  // Save template
  const handleSave = () => {
    setIsSaving(true);
    
    try {
      const data = getTemplateData();
      
      const existingTemplates = JSON.parse(localStorage.getItem('emitrix_saved_templates_list') || '[]');
      const updatedTemplates = [...existingTemplates, {
        id: data.id,
        templateId: data.templateId,
        templateName: data.templateName,
        description: data.description,
        templateType: data.templateType,
        savedAt: data.savedAt
      }];
      
      localStorage.setItem('emitrix_saved_templates_list', JSON.stringify(updatedTemplates));
      localStorage.setItem(`emitrix_template_${data.templateId}`, JSON.stringify(data));
      
      setHasUnsavedChanges(false);
      
      if (notification) {
        notification.success('Template saved successfully!');
      }
      
      setTimeout(() => {
        onNavigate('template-browser');
      }, 1500);
    } catch (error) {
      console.error('Error saving template:', error);
      if (notification) {
        notification.error('Failed to save template');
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
      label: 'Templates', 
      onClick: handleBack
    },
    { 
      label: 'Builder', 
      icon: FileText 
    }
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <PageHeader
            title={templateMetadata.templateName || 'Template Builder'}
            subtitle={templateMetadata.baseTemplate || 'Build your template'}
            breadcrumbs={breadcrumbs}
            onBack={handleBack}
            showBackButton={true}
          />
          
          <div className="flex items-center gap-3">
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
              {isSaving ? 'Saving...' : 'Save Template'}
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
            templateMetadata={templateMetadata}
            selectedItem={selectedItem}
            onUpdateSection={(id, updates) => {
              updateSection(id, updates);
              setHasUnsavedChanges(true);
            }}
            onUpdateTemplate={handleUpdateTemplate}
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
          templateData={getTemplateData()}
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
    </div>
  );
};

export default TemplateBuilderPage;