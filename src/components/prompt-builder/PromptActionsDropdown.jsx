import React, { useState, useRef, useEffect } from 'react';
import { MoreVertical, Eye, Edit, Trash2 } from 'lucide-react';

const PromptActionsDropdown = ({ prompt, onView, onEdit, onDelete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleAction = (action, callback) => {
    setIsOpen(false);
    callback(prompt);
  };

  return (
    <div className="relative inline-block" ref={dropdownRef}> {/* ✅ ADD inline-block */}
      {/* Trigger Button */}
      <button
        onClick={(e) => {
          e.stopPropagation(); // ✅ Prevent row click
          setIsOpen(!isOpen);
        }}
        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        title="More actions"
      >
        <MoreVertical className="w-5 h-5 text-gray-600" />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div 
          className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50" // ✅ CHANGE z-10 to z-50
          style={{ minWidth: '12rem' }} // ✅ ADD minimum width
        >
          <div className="py-1">
            <button
              onClick={() => handleAction('view', onView)}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
            >
              <Eye className="w-4 h-4 flex-shrink-0" />
              <span>View Prompts</span>
            </button>
            
            <button
              onClick={() => handleAction('edit', onEdit)}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors text-left"
            >
              <Edit className="w-4 h-4 flex-shrink-0" />
              <span>Edit Prompts</span>
            </button>
            
            <div className="border-t border-gray-100 my-1" />
            
            <button
              onClick={() => handleAction('delete', onDelete)}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
            >
              <Trash2 className="w-4 h-4 flex-shrink-0" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PromptActionsDropdown;