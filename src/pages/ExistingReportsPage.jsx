import React, { useState, useEffect } from 'react';
import { Home, FileText, Search, Filter, Plus } from 'lucide-react';
import PageHeader from '../components/shared/PageHeader';
import Button from '../components/ui/Button';
import ReportsTable from '../components/reports/ReportsTable';
import { reportsTableConfig } from '../config/reports/reportsTable.config';


const ExistingReportsPage = ({ onNavigate, notification }) => {
  const [reports, setReports] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOutputFormat, setSelectedOutputFormat] = useState('all');
  const [selectedTemplate, setSelectedTemplate] = useState('all');

  // Load reports from localStorage
  useEffect(() => {
    loadReports();
  }, []);

//   const loadReports = () => {
//     const savedReports = localStorage.getItem('emitrix_saved_reports');
//     if (savedReports) {
//       setReports(JSON.parse(savedReports));
//     }
//   };
const loadReports = () => {
  const savedReports = localStorage.getItem('emitrix_saved_reports');
  
  if (savedReports) {
    setReports(JSON.parse(savedReports));
  } else {
    // ✅ Load dummy data from config
    const dummyData = reportsTableConfig.dummyData;
    localStorage.setItem('emitrix_saved_reports', JSON.stringify(dummyData));
    setReports(dummyData);
  }
};

  // Filter reports
//   const filteredReports = reports.filter(report => {
//     const matchesSearch = 
//       report.reportName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       report.description.toLowerCase().includes(searchTerm.toLowerCase());
    
//     const matchesOutputFormat = 
//       selectedOutputFormat === 'all' || 
//       report.outputFormat === selectedOutputFormat;
    
//     const matchesTemplate = 
//       selectedTemplate === 'all' || 
//       report.template.toLowerCase() === selectedTemplate.toLowerCase();


//     return matchesSearch && matchesOutputFormat && matchesTemplate;
//   });
const filteredReports = reports.filter(report => {
  const matchesSearch = 
    report.reportName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.description.toLowerCase().includes(searchTerm.toLowerCase());
  
  const matchesOutputFormat = 
    selectedOutputFormat === 'all' || 
    report.outputFormat === selectedOutputFormat;
  
  // ✅ FIX: Check if template name includes the filter value
  const matchesTemplate = 
    selectedTemplate === 'all' || 
    report.template.toLowerCase().includes(selectedTemplate.toLowerCase());

  return matchesSearch && matchesOutputFormat && matchesTemplate;
});

  // Handle view report
  const handleView = (report) => {
    console.log('View report:', report);
    if (notification) {
      notification.info(`Viewing ${report.reportName}...`);
    }
    // TODO: Navigate to report viewer
  };

  // Handle edit report
  const handleEdit = (report) => {
    console.log('Edit report:', report);
    if (notification) {
      notification.info(`Editing ${report.reportName}...`);
    }
    // TODO: Navigate to report editor
  };

  // Handle delete report
  const handleDelete = (report) => {
    if (window.confirm(`Are you sure you want to delete "${report.reportName}"?`)) {
      const updatedReports = reports.filter(r => r.id !== report.id);
      setReports(updatedReports);
      localStorage.setItem('emitrix_saved_reports', JSON.stringify(updatedReports));
      
      if (notification) {
        notification.success('Report deleted successfully');
      }
    }
  };

  // Handle download report
  const handleDownload = (report) => {
    console.log('Download report:', report);
    if (notification) {
      notification.info(`Downloading ${report.reportName}...`);
    }
    // TODO: Implement download functionality
  };

  // Handle create new report
  const handleCreateNew = () => {
    onNavigate('template-browser');
  };

  const breadcrumbs = [
    { 
      label: 'Dashboard', 
      icon: Home,
      onClick: () => onNavigate('dashboard') 
    },
    { 
      label: 'Existing Reports', 
      icon: FileText 
    }
  ];

  return (
    <div className="p-6">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <PageHeader
          title="Existing Reports"
          subtitle="View, filter, and manage your reports.iew, filter, and manage your created reports"
          breadcrumbs={breadcrumbs}
          onBack={() => onNavigate('dashboard')}
          showBackButton={true}
          action={
            <Button
              variant="primary"
              size="md"
              onClick={handleCreateNew}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create New Report
            </Button>
          }
        />

        {/* Filters Bar */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6 mt-6">
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search reports..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#032D60] focus:border-transparent"
              />
            </div>
            
            {/* Output Format Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={selectedOutputFormat}
                onChange={(e) => setSelectedOutputFormat(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#032D60] focus:border-transparent"
              >
                {reportsTableConfig.filters.outputFormats.map(format => (
                  <option key={format.value} value={format.value}>
                    {format.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Template Filter */}
            <div className="flex items-center gap-2">
              <select
                value={selectedTemplate}
                onChange={(e) => setSelectedTemplate(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#032D60] focus:border-transparent"
              >
                {reportsTableConfig.filters.templates.map(template => (
                  <option key={template.value} value={template.value}>
                    {template.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            Showing <span className="font-medium text-gray-900">{filteredReports.length}</span> of{' '}
            <span className="font-medium text-gray-900">{reports.length}</span> reports
          </p>
        </div>

        {/* Reports Table */}
        <ReportsTable
          reports={filteredReports}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onDownload={handleDownload}
        />
      </div>
    </div>
  );
};

export default ExistingReportsPage;