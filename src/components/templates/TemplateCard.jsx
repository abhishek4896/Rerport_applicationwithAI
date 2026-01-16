import React from 'react';
import Button from '../ui/Button';
import Card from '../ui/Card';

const TemplateCard = ({ 
  icon: Icon,
  reportName, 
  description, 
  category,
  color = 'blue',
  onBrowse,
  createdAt,
  isCustom = false
}) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    orange: 'bg-orange-50 text-orange-600 border-orange-200',
    gray: 'bg-gray-50 text-gray-600 border-gray-200'
  };

  return (
    <Card className="p-6 hover:shadow-md transition-all">
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className={`w-14 h-14 rounded-lg flex items-center justify-center border ${colorClasses[color]}`}>
          {Icon && <Icon className="w-7 h-7" />}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {reportName}
              </h3>
              {category && (
                <span className="text-xs font-medium text-gray-500 uppercase">
                  {category}
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-4">
            {description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between">
            {createdAt && (
              <span className="text-xs text-gray-500">
                Created: {new Date(createdAt).toLocaleDateString()}
              </span>
            )}
            <Button 
              variant="primary" 
              size="sm"
              onClick={onBrowse}
            >
              Browse
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TemplateCard;