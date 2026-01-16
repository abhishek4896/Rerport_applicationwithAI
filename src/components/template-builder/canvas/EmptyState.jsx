import React from 'react';
import { FileStack, MousePointerClick } from 'lucide-react';

const EmptyState = () => {
  return (
    <div className="text-center py-16">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
        <FileStack className="w-8 h-8 text-gray-400" />
      </div>
      
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        Start Building Your Template
      </h3>
      
      <p className="text-gray-600 mb-6 max-w-md mx-auto">
        Drag sections from the left sidebar to add them to your template
      </p>

      <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
        <MousePointerClick className="w-4 h-4" />
        <span>Drag and drop to get started</span>
      </div>
    </div>
  );
};

export default EmptyState;