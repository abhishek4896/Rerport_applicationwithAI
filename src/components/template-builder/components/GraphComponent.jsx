import React, { useState } from 'react';
import { BarChart3, LineChart, PieChart, Link2 } from 'lucide-react';
import Button from '../../ui/Button';

const GraphComponent = ({ component, onUpdate }) => {
  const [graphData, setGraphData] = useState(
    component.content || {
      type: 'bar',
      title: '',
      xLabel: '',
      yLabel: '',
      data: []
    }
  );
  const [isExpression, setIsExpression] = useState(component.isExpression || false);

  const graphTypes = [
    { id: 'bar', name: 'Bar Chart', icon: BarChart3 },
    { id: 'line', name: 'Line Chart', icon: LineChart },
    { id: 'pie', name: 'Pie Chart', icon: PieChart }
  ];

  const handleTypeChange = (type) => {
    const updated = { ...graphData, type };
    setGraphData(updated);
    onUpdate({ content: updated });
  };

  const handleFieldChange = (field, value) => {
    const updated = { ...graphData, [field]: value };
    setGraphData(updated);
    onUpdate({ content: updated });
  };

  const handleMapToExpression = () => {
    setIsExpression(!isExpression);
    onUpdate({ isExpression: !isExpression });
  };

  return (
    <div className="space-y-3">
      {/* Graph Type Selection */}
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Chart Type
        </label>
        <div className="grid grid-cols-3 gap-2">
          {graphTypes.map((type) => {
            const Icon = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => handleTypeChange(type.id)}
                className={`
                  p-3 rounded-lg border-2 transition-all
                  ${graphData.type === type.id
                    ? 'border-[#032D60] bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                <Icon className={`w-5 h-5 mx-auto mb-1 ${
                  graphData.type === type.id ? 'text-[#032D60]' : 'text-gray-600'
                }`} />
                <p className="text-xs text-center text-gray-700">
                  {type.name.replace(' Chart', '')}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Graph Details */}
      <div className="space-y-2">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Chart Title
          </label>
          <input
            type="text"
            value={graphData.title}
            onChange={(e) => handleFieldChange('title', e.target.value)}
            placeholder="Enter chart title..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#032D60]"
          />
        </div>

        {graphData.type !== 'pie' && (
          <>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                X-Axis Label
              </label>
              <input
                type="text"
                value={graphData.xLabel}
                onChange={(e) => handleFieldChange('xLabel', e.target.value)}
                placeholder="e.g., Months"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#032D60]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Y-Axis Label
              </label>
              <input
                type="text"
                value={graphData.yLabel}
                onChange={(e) => handleFieldChange('yLabel', e.target.value)}
                placeholder="e.g., Revenue ($)"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#032D60]"
              />
            </div>
          </>
        )}
      </div>

      {/* Placeholder */}
      <div className="bg-gray-100 rounded-lg p-8 text-center border-2 border-dashed border-gray-300">
        <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
        <p className="text-sm text-gray-600">
          Chart preview will appear here
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Configure data source using expression builder
        </p>
      </div>

      {/* Map to Expression */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-xs text-gray-500">
          {isExpression ? 'Data source mapped' : 'No data source'}
        </span>
        <Button
          variant={isExpression ? 'primary' : 'outline'}
          size="xs"
          onClick={handleMapToExpression}
        >
          <Link2 className="w-3 h-3 mr-1" />
          {isExpression ? 'Unmap' : 'Map to Expression'}
        </Button>
      </div>
    </div>
  );
};

export default GraphComponent;