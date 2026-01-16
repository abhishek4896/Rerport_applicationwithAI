import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { Droppable } from '@hello-pangea/dnd';
import DraggableLayout from './DraggableLayout';

const LayoutsList = ({ currentLayout }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const layouts = [
    {
      id: '1-column',
      name: '1 Column',
      description: 'Single column layout',
      icon: '▭'
    },
    {
      id: '2-column',
      name: '2 Columns',
      description: 'Two column layout',
      icon: '▭▭'
    }
  ];

  return (
    <div className="p-4">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors mb-2"
      >
        {isExpanded ? (
          <ChevronDown className="w-4 h-4 text-gray-500" />
        ) : (
          <ChevronRight className="w-4 h-4 text-gray-500" />
        )}
        <span className="text-sm font-medium text-gray-700 flex-1 text-left">
          Layout Options
        </span>
        <span className="text-xs text-gray-500">
          {layouts.length}
        </span>
      </button>

      {/* Layouts */}
      {isExpanded && (
        <Droppable droppableId="layouts-list" type="LAYOUT" isDropDisabled={true}>
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="space-y-2"
            >
              {layouts.map((layout, index) => (
                <DraggableLayout
                  key={layout.id}
                  layout={layout}
                  index={index}
                  isActive={currentLayout === layout.id}
                />
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      )}
    </div>
  );
};

export default LayoutsList;