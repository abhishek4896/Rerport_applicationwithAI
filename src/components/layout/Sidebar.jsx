import React, { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { navigationConfig } from '../../config/navigation.config';
import Badge from '../ui/Badge';

const Sidebar = ({ activeItem, onNavigate, isOpen, onClose }) => {
  const [expandedItems, setExpandedItems] = useState(['reports', 'templates']); // Default expanded
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleExpand = (itemId) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const handleItemClick = (item) => {
    if (item.children) {
      toggleExpand(item.id);
    } else {
      onNavigate(item.path);
      onClose();
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-16 left-0 h-[calc(100vh-4rem)] bg-white border-r border-gray-200
          flex flex-col z-40 transition-all duration-300
          ${isCollapsed ? 'w-20' : 'w-64'}
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Main Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <div className="space-y-1">
            {navigationConfig.main.map((item) => {
              const Icon = item.icon;
              const isExpanded = expandedItems.includes(item.id);
              const hasChildren = item.children && item.children.length > 0;

              return (
                <div key={item.id}>
                  {/* Parent Item */}
                  <button
                    onClick={() => handleItemClick(item)}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-lg
                      transition-colors group
                      ${
                        activeItem === item.id && !hasChildren
                          ? 'bg-[#032D60] text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }
                    `}
                  >
                    <Icon
                      className={`w-5 h-5 flex-shrink-0 ${
                        activeItem === item.id && !hasChildren
                          ? 'text-white'
                          : 'text-gray-500 group-hover:text-gray-700'
                      }`}
                    />
                    
                    {!isCollapsed && (
                      <>
                        <span className="font-medium text-sm flex-1 text-left">
                          {item.label}
                        </span>

                        {/* Badge */}
                        {item.badge && (
                          <Badge variant={activeItem === item.id ? 'secondary' : 'primary'}>
                            {item.badge}
                          </Badge>
                        )}

                        {/* Dropdown Arrow */}
                        {hasChildren && (
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        )}
                      </>
                    )}
                  </button>

                  {/* Children Items (Dropdown) */}
                  {hasChildren && isExpanded && !isCollapsed && (
                    <div className="ml-4 mt-1 space-y-1">
                      {item.children.map((child) => {
                        const ChildIcon = child.icon;
                        const isActive = activeItem === child.id;

                        return (
                          <button
                            key={child.id}
                            onClick={() => {
                              onNavigate(child.path);
                              onClose();
                            }}
                            className={`
                              w-full flex items-center gap-3 px-4 py-2 rounded-lg
                              transition-colors text-sm
                              ${
                                isActive
                                  ? 'bg-[#032D60] text-white'
                                  : 'text-gray-600 hover:bg-gray-100'
                              }
                            `}
                          >
                            <ChildIcon
                              className={`w-4 h-4 flex-shrink-0 ${
                                isActive ? 'text-white' : 'text-gray-400'
                              }`}
                            />
                            <span>{child.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        {/* Bottom Navigation */}
        <div className="border-t border-gray-200 p-4">
          <div className="space-y-1 mb-3">
            {navigationConfig.bottom.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.path);
                    onClose();
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-lg
                    transition-colors
                    ${
                      isActive
                        ? 'bg-[#032D60] text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  <Icon
                    className={`w-5 h-5 flex-shrink-0 ${
                      isActive ? 'text-white' : 'text-gray-500'
                    }`}
                  />
                  {!isCollapsed && (
                    <span className="font-medium text-sm flex-1 text-left">
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Collapse Button */}
          <button
            onClick={toggleCollapse}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg
                     text-gray-600 hover:bg-gray-100 transition-colors border border-gray-200"
          >
            {isCollapsed ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <>
                <ChevronLeft className="w-5 h-5" />
                <span className="text-sm font-medium">Collapse</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;