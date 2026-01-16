// // src/hooks/useReportBuilder.js

// import { useState } from 'react';
// import { v4 as uuidv4 } from 'uuid';

// export const useReportBuilder = (initialData = {}) => {
//   // Report metadata (from modal)
//   const [reportMetadata, setReportMetadata] = useState({
//     reportName: initialData.reportName || '',
//     description: initialData.description || '',
//     startDate: initialData.startDate || '',
//     endDate: initialData.endDate || '',
//     status: initialData.status || 'Draft',
//     active: initialData.active !== undefined ? initialData.active : true,
//     templateId: initialData.templateId || '',
//     templateName: initialData.templateName || '',
//     templateFramework: initialData.templateFramework || '',
//     templateType: initialData.templateType || '',
//     outputFormat: initialData.outputFormat || 'pdf',
//     createdAt: new Date().toISOString(),
//     version: '1.0'
//   });

//   // Canvas state - Initialize with template sections if provided
//   const [canvasItems, setCanvasItems] = useState(initialData.canvasItems || []);
//   const [selectedItemId, setSelectedItemId] = useState(null);
//   const [layoutMode, setLayoutMode] = useState(initialData.layoutMode || '1-column');

//   // Get selected item
//   const selectedItem = canvasItems.find(item => item.id === selectedItemId);

//   // Add section to canvas
//   const addSection = (subsection, sectionData) => {
//     const newSection = {
//       id: uuidv4(),
//       subsectionId: subsection.id,
//       subsectionName: subsection.name,
//       description: subsection.description,
//       sectionId: sectionData.sectionId,
//       sectionName: sectionData.sectionName,
//       sectionColor: sectionData.sectionColor,
//       creationMethod: sectionData.creationMethod || 'manual',
//       aiFieldData: sectionData.aiFieldData || null,
//       components: [],
//       createdAt: new Date().toISOString()
//     };

//     setCanvasItems(prev => [...prev, newSection]);
//     setSelectedItemId(newSection.id);
//   };

//   // Remove section from canvas
//   const removeSection = (sectionId) => {
//     setCanvasItems(prev => prev.filter(item => item.id !== sectionId));
//     if (selectedItemId === sectionId) {
//       setSelectedItemId(null);
//     }
//   };

//   // Update section details
//   const updateSection = (sectionId, updates) => {
//     setCanvasItems(prev =>
//       prev.map(item =>
//         item.id === sectionId
//           ? { ...item, ...updates }
//           : item
//       )
//     );
//   };

//   // Add component to section
//   const addComponent = (sectionId, componentType) => {
//     const newComponent = {
//       id: uuidv4(),
//       type: componentType,
//       content: getDefaultContent(componentType),
//       isExpression: false,
//       expressionValue: null,
//       createdAt: new Date().toISOString()
//     };

//     setCanvasItems(prev =>
//       prev.map(item =>
//         item.id === sectionId
//           ? {
//               ...item,
//               components: [...item.components, newComponent]
//             }
//           : item
//       )
//     );
//   };

//   // Remove component from section
//   const removeComponent = (sectionId, componentId) => {
//     setCanvasItems(prev =>
//       prev.map(item =>
//         item.id === sectionId
//           ? {
//               ...item,
//               components: item.components.filter(comp => comp.id !== componentId)
//             }
//           : item
//       )
//     );
//   };

//   // Update component
//   const updateComponent = (sectionId, componentId, updates) => {
//     setCanvasItems(prev =>
//       prev.map(item =>
//         item.id === sectionId
//           ? {
//               ...item,
//               components: item.components.map(comp =>
//                 comp.id === componentId
//                   ? { ...comp, ...updates }
//                   : comp
//               )
//             }
//           : item
//       )
//     );
//   };

//   // Reorder canvas items (after drag and drop)
//   const reorderCanvasItems = (startIndex, endIndex) => {
//     const result = Array.from(canvasItems);
//     const [removed] = result.splice(startIndex, 1);
//     result.splice(endIndex, 0, removed);
//     setCanvasItems(result);
//   };

//   // Change layout mode
//   const changeLayout = (mode) => {
//     setLayoutMode(mode);
//   };

//   // Get report data for saving
//   const getReportData = () => {
//     return {
//       ...reportMetadata,
//       id: uuidv4(),
//       reportId: `report_${Date.now()}`,
//       savedAt: new Date().toISOString(),
//       layoutMode,
//       canvasItems: canvasItems.map(item => ({
//         id: item.id,
//         subsectionId: item.subsectionId,
//         subsectionName: item.subsectionName,
//         description: item.description,
//         sectionId: item.sectionId,
//         sectionName: item.sectionName,
//         sectionColor: item.sectionColor,
//         creationMethod: item.creationMethod,
//         aiFieldData: item.aiFieldData,
//         components: item.components.map(comp => ({
//           id: comp.id,
//           type: comp.type,
//           content: comp.content,
//           isExpression: comp.isExpression,
//           expressionValue: comp.expressionValue
//         }))
//       }))
//     };
//   };

//   // Clear canvas
//   const clearCanvas = () => {
//     setCanvasItems([]);
//     setSelectedItemId(null);
//   };

//   return {
//     // State
//     reportMetadata,
//     canvasItems,
//     selectedItemId,
//     selectedItem,
//     layoutMode,

//     // Actions
//     setReportMetadata,
//     addSection,
//     removeSection,
//     updateSection,
//     addComponent,
//     removeComponent,
//     updateComponent,
//     reorderCanvasItems,
//     changeLayout,
//     setSelectedItemId,
//     getReportData,
//     clearCanvas
//   };
// };

// // Helper function to get default content based on component type
// const getDefaultContent = (componentType) => {
//   switch (componentType) {
//     case 'text':
//       return 'Enter your text here...';
//     case 'table':
//       return {
//         headers: ['Column 1', 'Column 2'],
//         rows: [
//           ['Data 1', 'Data 2'],
//           ['Data 3', 'Data 4']
//         ]
//       };
//     case 'image':
//       return {
//         url: '',
//         alt: '',
//         caption: ''
//       };
//     case 'graph':
//       return {
//         type: 'bar',
//         data: [],
//         title: '',
//         xLabel: '',
//         yLabel: ''
//       };
//     default:
//       return null;
//   }
// };

// src/hooks/useReportBuilder.js

import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const useReportBuilder = (initialData = {}) => {
  const [reportMetadata, setReportMetadata] = useState({
    reportName: initialData.reportName || '',
    description: initialData.description || '',
    startDate: initialData.startDate || '',
    endDate: initialData.endDate || '',
    status: initialData.status || 'Draft',
    active: initialData.active !== undefined ? initialData.active : true,
    templateId: initialData.templateId || '',
    templateName: initialData.templateName || '',
    templateFramework: initialData.templateFramework || '',
    templateType: initialData.templateType || '',
    outputFormat: initialData.outputFormat || 'pdf',
    createdAt: new Date().toISOString(),
    version: '1.0'
  });

  const [canvasItems, setCanvasItems] = useState(initialData.canvasItems || []);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [layoutMode, setLayoutMode] = useState(initialData.layoutMode || '1-column');

  const selectedItem = canvasItems.find(item => item.id === selectedItemId);

  const addSection = (subsection, sectionData) => {
    const newSection = {
      id: uuidv4(),
      subsectionId: subsection.id, // ✅ KEEP subsectionId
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

    setCanvasItems(prev => [...prev, newSection]);
    setSelectedItemId(newSection.id);
  };

  const removeSection = (sectionId) => {
    setCanvasItems(prev => prev.filter(item => item.id !== sectionId));
    if (selectedItemId === sectionId) {
      setSelectedItemId(null);
    }
  };

  const updateSection = (sectionId, updates) => {
    setCanvasItems(prev =>
      prev.map(item =>
        item.id === sectionId
          ? { ...item, ...updates }
          : item
      )
    );
  };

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

  const reorderCanvasItems = (startIndex, endIndex) => {
    const result = Array.from(canvasItems);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);
    setCanvasItems(result);
  };

  const changeLayout = (mode) => {
    setLayoutMode(mode);
  };

  const getReportData = () => {
    return {
      ...reportMetadata,
      id: uuidv4(),
      reportId: `report_${Date.now()}`,
      savedAt: new Date().toISOString(),
      layoutMode,
      canvasItems: canvasItems.map(item => ({
        id: item.id,
        subsectionId: item.subsectionId, // ✅ INCLUDE subsectionId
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
          expressionValue: comp.expressionValue,
          // ✅ AI FLAGS
          aiGenerated: comp.aiGenerated || false,
          system_prompt: comp.system_prompt || null,
          system_prompt_source: comp.system_prompt_source || null,
          user_prompt: comp.user_prompt || null,
          aiGeneratedAt: comp.aiGeneratedAt || null
        }))
      }))
    };
  };

  const clearCanvas = () => {
    setCanvasItems([]);
    setSelectedItemId(null);
  };

  return {
    reportMetadata,
    canvasItems,
    selectedItemId,
    selectedItem,
    layoutMode,
    setReportMetadata,
    addSection,
    removeSection,
    updateSection,
    addComponent,
    removeComponent,
    updateComponent,
    reorderCanvasItems,
    changeLayout,
    setSelectedItemId,
    getReportData,
    clearCanvas
  };
};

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