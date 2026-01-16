import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { GripVertical } from 'lucide-react';

const DraggableSection = ({ subsection, index, sectionColor }) => {
  return (
    <Draggable
      draggableId={`section-${subsection.id}`}
      index={index}
    >
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`
            group p-3 rounded-lg border transition-all cursor-move
            ${snapshot.isDragging
              ? 'bg-blue-50 border-blue-300 shadow-lg'
              : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm'
            }
          `}
        >
          <div className="flex items-start gap-2">
            <GripVertical className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: sectionColor }}
                />
                <h4 className="text-sm font-medium text-gray-900 truncate">
                  {subsection.name}
                </h4>
              </div>
              <p className="text-xs text-gray-500 line-clamp-2">
                {subsection.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default DraggableSection;