import React, { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle, Database, Server, Globe, Code } from 'lucide-react';

const ConnectionCard = ({ connection }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Header - Always Visible */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-[#032D60] to-[#5932EA] rounded-lg flex items-center justify-center">
              <Database className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{connection.name}</h3>
              <p className="text-sm text-gray-500">{connection.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium">
            <CheckCircle className="w-4 h-4" />
            {connection.status}
          </div>
        </div>

        {/* Connection URL */}
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          <Globe className="w-4 h-4" />
          <span className="font-mono">{connection.url}</span>
        </div>

        {/* Available Expressions - ALWAYS VISIBLE */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-3">
            <Code className="w-5 h-5 text-[#032D60]" />
            <h4 className="text-sm font-semibold text-gray-900">Available Expressions</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {connection.expressions.map((expr, index) => (
              <div key={index} className="bg-gray-50 rounded-lg border border-gray-200 p-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{expr.icon}</span>
                  <h5 className="font-medium text-gray-900 text-sm">{expr.type}</h5>
                </div>
                <p className="text-xs text-gray-600">{expr.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-sm font-medium text-gray-700"
        >
          {isExpanded ? (
            <>
              <ChevronUp className="w-4 h-4" />
              Show Less
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" />
              Show More
            </>
          )}
        </button>
      </div>

      {/* Expanded Content - Detailed Information */}
      {isExpanded && (
        <div className="border-t border-gray-200 p-5 bg-gray-50 space-y-6">
          {/* Dataloader-UI Information */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Server className="w-5 h-5 text-[#032D60]" />
              <h4 className="font-semibold text-gray-900">Dataloader-UI Information</h4>
            </div>
            
            {/* Backend */}
            <div className="mb-4">
              <h5 className="text-sm font-medium text-gray-700 mb-2">
                Backend ({connection.backend.framework} - Port {connection.backend.port})
              </h5>
              <div className="space-y-1">
                {connection.backend.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-[#032D60] mt-1">•</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                  {connection.backend.authentication}
                </span>
                <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">
                  {connection.backend.logging}
                </span>
                {connection.backend.database.map((db, index) => (
                  <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                    {db}
                  </span>
                ))}
              </div>
            </div>

            {/* Frontend */}
            <div>
              <h5 className="text-sm font-medium text-gray-700 mb-2">
                Frontend ({connection.frontend.framework} - Port {connection.frontend.port})
              </h5>
              <div className="flex flex-wrap gap-2">
                {connection.frontend.technologies.map((tech, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-200 text-gray-800 text-xs rounded">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* API Configuration */}
          <div>
            <h5 className="text-sm font-medium text-gray-700 mb-2">API Configuration</h5>
            <div className="bg-white rounded-lg border border-gray-200 p-3 space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Base URL:</span>
                <span className="font-mono text-gray-900">{connection.api.baseUrl}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Credentials:</span>
                <span className="font-medium text-gray-900">{connection.api.credentials}</span>
              </div>
              <div className="flex items-start justify-between">
                <span className="text-gray-600">Methods:</span>
                <div className="flex flex-wrap gap-1 justify-end">
                  {connection.api.methods.map((method, index) => (
                    <span key={index} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded">
                      {method}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConnectionCard;