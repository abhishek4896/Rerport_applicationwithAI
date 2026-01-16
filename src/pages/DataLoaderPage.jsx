import React from 'react';
import { Home, Upload, Database } from 'lucide-react';
import PageHeader from '../components/shared/PageHeader';
import ConnectionCard from '../components/data-loader/ConnectionCard';
import { dataLoaderConnections } from '../config/data-loader/connections.config';

const DataLoaderPage = ({ onNavigate, notification }) => {
  const breadcrumbs = [
    { 
      label: 'Dashboard', 
      icon: Home,
      onClick: () => onNavigate('dashboard') 
    },
    { 
      label: 'Connections',
      onClick: () => onNavigate('dashboard')
    },
    { 
      label: 'Data Loader', 
      icon: Upload 
    }
  ];

  return (
    <div className="p-6">
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <PageHeader
          title="Data Loader"
          subtitle="Manage your data connections and integrations"
          breadcrumbs={breadcrumbs}
          onBack={() => onNavigate('dashboard')}
          showBackButton={true}
        />

        {/* Connected Connections Section */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-4">
            <Database className="w-5 h-5 text-[#032D60]" />
            <h2 className="text-lg font-semibold text-gray-900">
              Connected Connections
            </h2>
            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
              {dataLoaderConnections.length}
            </span>
          </div>

          {/* Connection Cards */}
          <div className="space-y-4">
            {dataLoaderConnections.map(connection => (
              <ConnectionCard key={connection.id} connection={connection} />
            ))}
          </div>

          {/* Empty State (if no connections) */}
          {dataLoaderConnections.length === 0 && (
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <Database className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No connections available
              </h3>
              <p className="text-gray-600">
                Connect your data sources to get started
              </p>
            </div>
          )}
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <Database className="w-5 h-5 text-blue-600 mt-0.5" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-blue-900 mb-1">
                About Data Loader
              </h3>
              <p className="text-sm text-blue-700">
                The Data Loader connects to external data sources and provides expression evaluation 
                capabilities for field-level and table-level transformations. Use the available 
                expressions to dynamically process your data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataLoaderPage;