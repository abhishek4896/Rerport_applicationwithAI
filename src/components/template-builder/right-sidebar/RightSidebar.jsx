import React from 'react';
import TemplateDetails from './TemplateDetails';
import SectionDetails from './SectionDetails';
import ComponentsList from './ComponentsList';

const RightSidebar = ({
  templateMetadata,
  selectedItem,
  onUpdateSection,
  onUpdateTemplate //  NEW PROP
}) => {
  return (
    <div className="h-full flex flex-col">
      {/* Template Details - Always visible */}
      <div className="border-b border-gray-200">
        <TemplateDetails 
          metadata={templateMetadata} 
          onUpdate={onUpdateTemplate} //  PASS FUNCTION
        />
      </div>

      {/* Section Details - Visible when section selected */}
      {selectedItem && (
        <div className="border-b border-gray-200">
          <SectionDetails
            section={selectedItem}
            onUpdate={onUpdateSection}
          />
        </div>
      )}

      {/* Components List - Always visible */}
      <div className="flex-1 overflow-y-auto">
        <ComponentsList />
      </div>
    </div>
  );
};

export default RightSidebar;