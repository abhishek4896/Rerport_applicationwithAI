import React from 'react';
import Button from '../ui/Button';
import Card from '../ui/Card';


const Tile = ({ Icon, title, description, buttonText, buttonVariant, onAction }) => {
  return (
    <Card className="p-6 hover:shadow-md hover:border-[#032D60] transition-all">
      {/* Icon */}
      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-[#032D60]" />
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-600 mb-4 min-h-[40px]">
        {description}
      </p>

      {/* Action Button */}
      <Button
        variant={buttonVariant}
        size="sm"
        onClick={onAction}
        fullWidth
      >
        {buttonText}
      </Button>
    </Card>
  );
};

export default Tile;