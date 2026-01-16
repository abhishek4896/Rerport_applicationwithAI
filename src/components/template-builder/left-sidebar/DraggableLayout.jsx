import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { GripVertical, LayoutGrid } from 'lucide-react';

const DraggableLayout = ({ layout, index, isActive }) => {
  return (
    <Draggable
      draggableId={`layout-${layout.id}`}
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
              : isActive
              ? 'bg-blue-50 border-blue-300'
              : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm'
            }
          `}
        >
          <div className="flex items-center gap-2">
            <GripVertical className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <LayoutGrid className="w-4 h-4 text-gray-600 flex-shrink-0" />
            <div className="flex-1">
              <h4 className="text-sm font-medium text-gray-900">
                {layout.name}
              </h4>
              <p className="text-xs text-gray-500">
                {layout.description}
              </p>
            </div>
            {isActive && (
              <span className="text-xs font-medium text-blue-600">
                Active
              </span>
            )}
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default DraggableLayout;