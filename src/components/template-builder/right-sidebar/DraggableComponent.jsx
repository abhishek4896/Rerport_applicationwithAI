import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { FileText, Table, Image, BarChart3, GripVertical } from 'lucide-react';

const DraggableComponent = ({ component, index }) => {
  const getIcon = () => {
    switch (component.id) {
      case 'text': return FileText;
      case 'table': return Table;
      case 'image': return Image;
      case 'graph': return BarChart3;
      default: return FileText;
    }
  };

  const Icon = getIcon();

  return (
    <Draggable
      draggableId={`component-${component.id}`}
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
          <div className="flex items-center gap-2">
            <GripVertical className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${component.color}20` }}
            >
              <Icon 
                className="w-4 h-4"
                style={{ color: component.color }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-gray-900">
                {component.name}
              </h4>
              <p className="text-xs text-gray-500">
                {component.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default DraggableComponent;