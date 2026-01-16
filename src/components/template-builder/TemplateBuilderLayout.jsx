import React from 'react';
import { DragDropContext } from '@hello-pangea/dnd';

const TemplateBuilderLayout = ({
  leftSidebar,
  canvas,
  rightSidebar,
  onDragEnd
}) => {
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex h-[calc(100vh-4rem)] bg-gray-50">
        {/* Left Sidebar - Sections & Layouts */}
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto flex-shrink-0">
          {leftSidebar}
        </div>

        {/* Middle Canvas - Drop Area */}
        <div className="flex-1 overflow-y-auto">
          {canvas}
        </div>

        {/* Right Sidebar - Details & Components */}
        <div className="w-80 bg-white border-l border-gray-200 overflow-y-auto flex-shrink-0">
          {rightSidebar}
        </div>
      </div>
    </DragDropContext>
  );
};

export default TemplateBuilderLayout;