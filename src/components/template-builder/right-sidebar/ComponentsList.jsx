import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Sparkles } from 'lucide-react';
import { Droppable } from '@hello-pangea/dnd';
import DraggableComponent from './DraggableComponent';

const ComponentsList = () => {
  const [isExpanded, setIsExpanded] = useState(true);

  const components = [
    {
      id: 'text',
      name: 'Text Section',
      description: 'Add rich text content',
      color: '#5932EA'
    },
    {
      id: 'table',
      name: 'Table Section',
      description: 'Add structured data tables',
      color: '#0467AE'
    },
    {
      id: 'image',
      name: 'Image Section',
      description: 'Add images and graphics',
      color: '#56ab2f'
    },
    {
      id: 'graph',
      name: 'Graph Section',
      description: 'Add charts and visualizations',
      color: '#30cfd0'
    }
  ];

  return (
    <div className="p-4">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-2 mb-3"
      >
        {isExpanded ? (
          <ChevronDown className="w-4 h-4 text-gray-500" />
        ) : (
          <ChevronRight className="w-4 h-4 text-gray-500" />
        )}
        <Sparkles className="w-4 h-4 text-[#032D60]" />
        <h3 className="text-sm font-semibold text-gray-900 flex-1 text-left">
          Add Components
        </h3>
      </button>

      {/* Components */}
      {isExpanded && (
        <div>
          <p className="text-xs text-gray-500 mb-3">
            Drag to canvas to add
          </p>

          <Droppable droppableId="components-list" type="COMPONENT" isDropDisabled={true}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="space-y-2"
              >
                {components.map((component, index) => (
                  <DraggableComponent
                    key={component.id}
                    component={component}
                    index={index}
                  />
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </div>
      )}
    </div>
  );
};

export default ComponentsList;