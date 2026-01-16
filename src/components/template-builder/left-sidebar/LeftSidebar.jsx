import React from 'react';
import { Search } from 'lucide-react';
import SectionsList from './SectionsList';
import LayoutsList from './LayoutsList';

const LeftSidebar = ({ sections, layoutMode }) => {
  const [searchQuery, setSearchQuery] = React.useState('');

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">
          Components
        </h2>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search sections..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#032D60] focus:border-[#032D60]"
          />
        </div>
      </div>

      {/* Sections List */}
      <div className="flex-1 overflow-y-auto">
        <SectionsList 
          sections={sections}
          searchQuery={searchQuery}
        />
      </div>

      {/* Layouts List */}
      <div className="border-t border-gray-200">
        <LayoutsList currentLayout={layoutMode} />
      </div>
    </div>
  );
};

export default LeftSidebar;