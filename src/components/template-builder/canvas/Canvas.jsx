// import React from 'react';
// import { Droppable } from '@hello-pangea/dnd';
// import EmptyState from './EmptyState';
// import CanvasSection from './CanvasSection';

// const Canvas = ({
//   canvasItems,
//   selectedItemId,
//   layoutMode,
//   onSelectItem,
//   onRemoveSection,
//   onRemoveComponent,
//   onUpdateComponent
// }) => {
//   return (
//     <div className="p-6">
//       <Droppable droppableId="canvas" type="SECTION">
//         {(provided, snapshot) => (
//           <div
//             ref={provided.innerRef}
//             {...provided.droppableProps}
//             className={`
//               min-h-[calc(100vh-12rem)] rounded-lg border-2 border-dashed transition-colors
//               ${snapshot.isDraggingOver
//                 ? 'border-blue-400 bg-blue-50'
//                 : 'border-gray-300 bg-white'
//               }
//               ${canvasItems.length === 0 ? 'flex items-center justify-center' : 'p-6'}
//             `}
//           >
//             {canvasItems.length === 0 ? (
//               <EmptyState />
//             ) : (
//               <div className={`space-y-6 ${layoutMode === '2-column' ? 'grid grid-cols-2 gap-6' : ''}`}>
//                 {canvasItems.map((item, index) => (
//                   <CanvasSection
//                     key={item.id}
//                     section={item}
//                     index={index}
//                     isSelected={selectedItemId === item.id}
//                     onSelect={() => onSelectItem(item.id)}
//                     onRemove={() => onRemoveSection(item.id)}
//                     onRemoveComponent={onRemoveComponent}
//                     onUpdateComponent={onUpdateComponent}
//                   />
//                 ))}
//               </div>
//             )}
//             {provided.placeholder}
//           </div>
//         )}
//       </Droppable>
//     </div>
//   );
// };

// export default Canvas;

// src/components/template-builder/canvas/Canvas.jsx

import React from 'react';
// import { Droppable } from 'react-beautiful-dnd';
import CanvasSection from './CanvasSection';
import { Droppable } from '@hello-pangea/dnd';

const Canvas = ({
  canvasItems,
  selectedItemId,
  layoutMode,
  onSelectItem,
  onRemoveSection,
  onRemoveComponent,
  onUpdateComponent
}) => {
  return (
    <Droppable droppableId="canvas" type="SECTION">
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.droppableProps}
          className={`flex-1 p-6 overflow-y-auto ${
            snapshot.isDraggingOver ? 'bg-blue-50' : 'bg-gray-100'
          }`}
          style={{ minHeight: '100%' }}
        >
          {canvasItems.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="text-6xl mb-4">📄</div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  Your canvas is empty
                </h3>
                <p className="text-gray-500">
                  Drag sections from the left sidebar to start building your template
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {canvasItems.map((item, index) => (
                <CanvasSection
                  key={item.id}
                  section={item}
                  index={index}
                  isSelected={selectedItemId === item.id}
                  onSelect={onSelectItem}
                  onRemove={onRemoveSection}
                  onRemoveComponent={onRemoveComponent}
                  onUpdateComponent={onUpdateComponent}
                  subsectionId={item.subsectionId} // ✅ PASS subsectionId
                />
              ))}
            </div>
          )}
          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
};

export default Canvas;