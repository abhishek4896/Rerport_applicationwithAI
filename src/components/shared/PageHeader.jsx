import React from 'react';
import { ChevronLeft } from 'lucide-react';

const PageHeader = ({ 
  title, 
  subtitle, 
  breadcrumbs = [], 
  onBack,
  showBackButton = true,
  action // ✅ ADD THIS PROP
}) => {
  return (
    <div className="mb-8">
      {/* Breadcrumbs */}
      {breadcrumbs.length > 0 && (
        <nav className="flex items-center gap-2 text-sm mb-4">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={index}>
              {index > 0 && (
                <span className="text-gray-400">/</span>
              )}
              {crumb.icon && (
                <crumb.icon className="w-4 h-4 text-gray-500" />
              )}
              {crumb.onClick ? (
                <button
                  onClick={crumb.onClick}
                  className="text-gray-600 hover:text-[#032D60] transition-colors"
                >
                  {crumb.label}
                </button>
              ) : (
                <span className={index === breadcrumbs.length - 1 ? 'text-[#032D60] font-medium' : 'text-gray-600'}>
                  {crumb.label}
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>
      )}

      {/* Back Button + Title + Action */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          {/* Back Button */}
          {showBackButton && onBack && (
            <button
              onClick={onBack}
              className="flex items-center justify-center w-10 h-10 rounded-lg border border-gray-300 
                       text-gray-600 hover:bg-gray-100 hover:border-[#032D60] hover:text-[#032D60] 
                       transition-all"
              title="Go back"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* Title & Subtitle */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-[#032D60]">
              {title}
            </h1>
            {subtitle && (
              <p className="text-gray-600 mt-1">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* ✅ Action Button (if provided) */}
        {action && (
          <div>
            {action}
          </div>
        )}
      </div>
    </div>
  );
};

export default PageHeader;