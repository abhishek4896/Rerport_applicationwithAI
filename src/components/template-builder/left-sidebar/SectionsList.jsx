import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { Droppable } from '@hello-pangea/dnd';
import DraggableSection from './DraggableSection';

const SectionsList = ({ sections, searchQuery }) => {
  const [expandedSections, setExpandedSections] = useState(['section_a']);

  const toggleSection = (sectionId) => {
    setExpandedSections(prev =>
      prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const filterSubsections = (subsections) => {
    if (!searchQuery) return subsections;
    
    return subsections.filter(sub =>
      sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  return (
    <Droppable droppableId="sections-list" type="SECTION" isDropDisabled={true}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.droppableProps}
          className="p-4 space-y-3"
        >
          <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">
            Standard Sections
          </h3>

          {sections.map((section) => {
            const isExpanded = expandedSections.includes(section.id);
            const filteredSubs = filterSubsections(section.subsections);

            if (searchQuery && filteredSubs.length === 0) return null;

            return (
              <div key={section.id} className="space-y-1">
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-gray-500" />
                  )}
                  <section.icon 
                    className="w-4 h-4" 
                    style={{ color: section.color }}
                  />
                  <span className="text-sm font-medium text-gray-700 flex-1 text-left">
                    {section.name.replace('Section ', '')}
                  </span>
                  <span className="text-xs text-gray-500">
                    {filteredSubs.length}
                  </span>
                </button>

                {/* Subsections */}
                {isExpanded && (
                  <div className="ml-6 space-y-1">
                    {filteredSubs.map((subsection, index) => (
                      <DraggableSection
                        key={subsection.id}
                        subsection={subsection}
                        index={index}
                        sectionColor={section.color}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
};

export default SectionsList;