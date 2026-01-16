
// import React from 'react';
// import { Draggable, Droppable } from '@hello-pangea/dnd';
// import { GripVertical, Trash2, Plus } from 'lucide-react';
// import CanvasComponent from './CanvasComponent';

// const CanvasSection = ({
//   section,
//   index,
//   isSelected,
//   onSelect,
//   onRemove,
//   onRemoveComponent,
//   onUpdateComponent
// }) => {
//   return (
//     <Draggable draggableId={section.id} index={index}>
//       {(provided, snapshot) => (
//         <div
//           ref={provided.innerRef}
//           {...provided.draggableProps}
//           onClick={onSelect}
//           className={`
//             bg-white rounded-lg border-2 transition-all
//             ${snapshot.isDragging
//               ? 'border-blue-400 shadow-lg'
//               : isSelected
//               ? 'border-[#032D60] shadow-md'
//               : 'border-gray-200 hover:border-gray-300'
//             }
//           `}
//         >
//           {/* Section Header */}
//           <div
//             className="flex items-center gap-3 p-4 border-b border-gray-200"
//             style={{ borderLeftWidth: '4px', borderLeftColor: section.sectionColor }}
//           >
//             <div
//               {...provided.dragHandleProps}
//               className="cursor-move"
//             >
//               <GripVertical className="w-5 h-5 text-gray-400" />
//             </div>

//             <div className="flex-1 min-w-0">
//               <h3 className="text-sm font-semibold text-gray-900 truncate">
//                 {section.subsectionName}
//               </h3>
//               <p className="text-xs text-gray-500 truncate">
//                 {section.description}
//               </p>
//             </div>

//             <button
//               onClick={(e) => {
//                 e.stopPropagation();
//                 onRemove();
//               }}
//               className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
//             >
//               <Trash2 className="w-4 h-4" />
//             </button>
//           </div>

//           {/* Components Drop Zone */}
//           <Droppable
//             droppableId={`section-${section.id}`}
//             type="COMPONENT"
//           >
//             {(provided, snapshot) => (
//               <div
//                 ref={provided.innerRef}
//                 {...provided.droppableProps}
//                 className={`
//                   p-4 min-h-[120px]
//                   ${snapshot.isDraggingOver ? 'bg-blue-50' : ''}
//                 `}
//               >
//                 {section.components.length === 0 ? (
//                   <div className="flex flex-col items-center justify-center py-8 text-center">
//                     <Plus className="w-8 h-8 text-gray-400 mb-2" />
//                     <p className="text-sm text-gray-500">
//                       Drag components here from the right sidebar
//                     </p>
//                   </div>
//                 ) : (
//                   <div className="space-y-3">
//                     {section.components.map((component) => (
//                       <CanvasComponent
//                         key={component.id}
//                         component={component}
//                         sectionId={section.id}
//                         onRemove={() => onRemoveComponent(section.id, component.id)}
//                         onUpdate={(updates) => onUpdateComponent(section.id, component.id, updates)}
//                       />
//                     ))}
//                   </div>
//                 )}
//                 {provided.placeholder}
//               </div>
//             )}
//           </Droppable>
//         </div>
//       )}
//     </Draggable>
//   );
// };

// export default CanvasSection;

// src/components/template-builder/canvas/CanvasSection.jsx

import React from 'react';
import { Draggable, Droppable } from '@hello-pangea/dnd';
import { GripVertical, Trash2, Plus } from 'lucide-react';
import TextComponent from '../components/TextComponent'; // ✅ CORRECT PATH
import TableComponent from '../components/TableComponent'; // ✅ CORRECT PATH
import ImageComponent from '../components/ImageComponent'; // ✅ CORRECT PATH
import GraphComponent from '../components/GraphComponent'; // ✅ CORRECT PATH

const CanvasSection = ({
  section,
  index,
  isSelected,
  onSelect,
  onRemove,
  onRemoveComponent,
  onUpdateComponent,
  subsectionId // ✅ RECEIVE subsectionId
}) => {
  // Render component based on type
  const renderComponent = (component) => {
    const baseProps = {
      component,
      onUpdate: (updates) => onUpdateComponent(section.id, component.id, updates),
      subsectionId: subsectionId || section.subsectionId // ✅ PASS subsectionId
    };

    switch (component.type) {
      case 'text':
        return <TextComponent {...baseProps} />;
      case 'table':
        return <TableComponent {...baseProps} />;
      case 'image':
        return <ImageComponent {...baseProps} />;
      case 'graph':
        return <GraphComponent {...baseProps} />;
      default:
        return (
          <div className="text-gray-400 text-sm">
            Unknown component type: {component.type}
          </div>
        );
    }
  };

  return (
    <Draggable draggableId={section.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          onClick={onSelect}
          className={`
            bg-white rounded-lg border-2 transition-all
            ${snapshot.isDragging
              ? 'border-blue-400 shadow-lg'
              : isSelected
              ? 'border-[#032D60] shadow-md'
              : 'border-gray-200 hover:border-gray-300'
            }
          `}
        >
          {/* Section Header */}
          <div
            className="flex items-center gap-3 p-4 border-b border-gray-200"
            style={{ borderLeftWidth: '4px', borderLeftColor: section.sectionColor }}
          >
            <div
              {...provided.dragHandleProps}
              className="cursor-move"
            >
              <GripVertical className="w-5 h-5 text-gray-400" />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-gray-900 truncate">
                {section.subsectionName}
              </h3>
              <p className="text-xs text-gray-500 truncate">
                {section.description}
              </p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove();
              }}
              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Components Drop Zone */}
          <Droppable
            droppableId={`section-${section.id}`}
            type="COMPONENT"
          >
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`
                  p-4 min-h-[120px]
                  ${snapshot.isDraggingOver ? 'bg-blue-50' : ''}
                `}
              >
                {section.components.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <Plus className="w-8 h-8 text-gray-400 mb-2" />
                    <p className="text-sm text-gray-500">
                      Drag components here from the right sidebar
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {section.components.map((component) => (
                      <div
                        key={component.id}
                        className="relative group bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-blue-300 transition-colors"
                      >
                        {/* Component Delete Button */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (window.confirm('Remove this component?')) {
                              onRemoveComponent(section.id, component.id);
                            }
                          }}
                          className="absolute top-2 right-2 p-1.5 bg-red-100 text-red-600 rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-200 z-10"
                          title="Remove Component"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        {/* Render Component */}
                        {renderComponent(component)}
                      </div>
                    ))}
                  </div>
                )}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </div>
      )}
    </Draggable>
  );
};

export default CanvasSection;