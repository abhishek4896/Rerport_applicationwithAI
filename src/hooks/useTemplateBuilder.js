import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const useTemplateBuilder = (initialData = {}) => {
  // Template metadata (from modal)
  const [templateMetadata, setTemplateMetadata] = useState({
    templateName: initialData.templateName || '',
    description: initialData.description || '',
    templateFramework: initialData.templateFramework || '',
    templateType: initialData.templateType || '',
    baseTemplate: initialData.baseTemplate || '',
    outputFormat: initialData.outputFormat || 'pdf',
    createdAt: new Date().toISOString(),
    version: '1.0'
  });

  // Canvas state
  const [canvasItems, setCanvasItems] = useState([]);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [layoutMode, setLayoutMode] = useState('1-column');

  // Get selected item
  const selectedItem = canvasItems.find(item => item.id === selectedItemId);

  // Add section to canvas
  const addSection = (subsection, sectionData) => {
    const newSection = {
      id: uuidv4(),
      subsectionId: subsection.id,
      subsectionName: subsection.name,
      description: subsection.description,
      sectionId: sectionData.sectionId,
      sectionName: sectionData.sectionName,
      sectionColor: sectionData.sectionColor,
      creationMethod: sectionData.creationMethod || 'manual',
      aiFieldData: sectionData.aiFieldData || null,
      components: [],
      createdAt: new Date().toISOString()
    };

    // If AI generation, create text component with field values
    if (sectionData.creationMethod === 'ai' && sectionData.aiFieldData) {
      const textContent = generateTextFromFields(sectionData.aiFieldData, subsection.fields);
      
      // Check if any field uses expressions
      const hasExpressions = Object.values(sectionData.aiFieldData).some(f => f.isExpression);
      
      const textComponent = {
        id: uuidv4(),
        type: 'text',
        content: textContent,
        isExpression: hasExpressions,
        expressionValue: hasExpressions ? JSON.stringify(sectionData.aiFieldData) : null,
        createdAt: new Date().toISOString()
      };

      newSection.components.push(textComponent);
    }

    setCanvasItems(prev => [...prev, newSection]);
    setSelectedItemId(newSection.id);
  };

  // Remove section from canvas
  const removeSection = (sectionId) => {
    setCanvasItems(prev => prev.filter(item => item.id !== sectionId));
    if (selectedItemId === sectionId) {
      setSelectedItemId(null);
    }
  };

  // Update section details
  const updateSection = (sectionId, updates) => {
    setCanvasItems(prev =>
      prev.map(item =>
        item.id === sectionId
          ? { ...item, ...updates }
          : item
      )
    );
  };

  // Add component to section
  const addComponent = (sectionId, componentType) => {
    const newComponent = {
      id: uuidv4(),
      type: componentType,
      content: getDefaultContent(componentType),
      isExpression: false,
      expressionValue: null,
      createdAt: new Date().toISOString()
    };

    setCanvasItems(prev =>
      prev.map(item =>
        item.id === sectionId
          ? {
              ...item,
              components: [...item.components, newComponent]
            }
          : item
      )
    );
  };

  // Remove component from section
  const removeComponent = (sectionId, componentId) => {
    setCanvasItems(prev =>
      prev.map(item =>
        item.id === sectionId
          ? {
              ...item,
              components: item.components.filter(comp => comp.id !== componentId)
            }
          : item
      )
    );
  };

  // Update component
  const updateComponent = (sectionId, componentId, updates) => {
    setCanvasItems(prev =>
      prev.map(item =>
        item.id === sectionId
          ? {
              ...item,
              components: item.components.map(comp =>
                comp.id === componentId
                  ? { ...comp, ...updates }
                  : comp
              )
            }
          : item
      )
    );
  };

  // Reorder canvas items (after drag and drop)
  const reorderCanvasItems = (startIndex, endIndex) => {
    const result = Array.from(canvasItems);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    setCanvasItems(result);
  };

  // Reorder components within a section
  const reorderComponents = (sectionId, startIndex, endIndex) => {
    setCanvasItems(prev =>
      prev.map(item => {
        if (item.id === sectionId) {
          const newComponents = Array.from(item.components);
          const [removed] = newComponents.splice(startIndex, 1);
          newComponents.splice(endIndex, 0, removed);
          return { ...item, components: newComponents };
        }
        return item;
      })
    );
  };

  // Change layout mode
  const changeLayout = (mode) => {
    setLayoutMode(mode);
  };

  // ✅ UPDATED: Get template data for saving
  const getTemplateData = () => {
    return {
      ...templateMetadata,
      id: uuidv4(),
      templateId: `${templateMetadata.templateType}-${Date.now()}`,
      savedAt: new Date().toISOString(),
      layoutMode,
      canvasItems: canvasItems.map(item => ({
        id: item.id,
        subsectionId: item.subsectionId,
        subsectionName: item.subsectionName,
        description: item.description,
        sectionId: item.sectionId,
        sectionName: item.sectionName,
        sectionColor: item.sectionColor,
        creationMethod: item.creationMethod,
        aiFieldData: item.aiFieldData,
        components: item.components.map(comp => ({
          id: comp.id,
          type: comp.type,
          content: comp.content,
          isExpression: comp.isExpression,
          expressionValue: comp.expressionValue  // ✅ ADDED THIS LINE
        }))
      }))
    };
  };

  // Clear canvas
  const clearCanvas = () => {
    setCanvasItems([]);
    setSelectedItemId(null);
  };

  return {
    // State
    templateMetadata,
    canvasItems,
    selectedItemId,
    selectedItem,
    layoutMode,

    // Actions
    setTemplateMetadata,
    addSection,
    removeSection,
    updateSection,
    addComponent,
    removeComponent,
    updateComponent,
    reorderCanvasItems,
    reorderComponents,
    changeLayout,
    setSelectedItemId,
    getTemplateData,
    clearCanvas
  };
};

// Generate text content from AI field values
const generateTextFromFields = (fieldData, fields) => {
  if (!fieldData || !fields) return 'No data provided';

  const parts = [];

  fields.forEach(field => {
    const fieldValue = fieldData[field.id];
    if (fieldValue && fieldValue.value) {
      parts.push(`${field.label}: ${fieldValue.value}`);
    }
  });

  return parts.join(', ');
};

// Helper function to get default content based on component type
const getDefaultContent = (componentType) => {
  switch (componentType) {
    case 'text':
      return 'Enter your text here...';
    case 'table':
      return {
        headers: ['Column 1', 'Column 2'],
        rows: [
          ['Data 1', 'Data 2'],
          ['Data 3', 'Data 4']
        ]
      };
    case 'image':
      return {
        url: '',
        alt: '',
        caption: ''
      };
    case 'graph':
      return {
        type: 'bar',
        data: [],
        title: '',
        xLabel: '',
        yLabel: ''
      };
    default:
      return null;
  }
};