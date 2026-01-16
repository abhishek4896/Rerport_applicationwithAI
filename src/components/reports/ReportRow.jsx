import React from 'react';
import { FileText } from 'lucide-react';
import ReportActionsDropdown from './ReportActionsDropdown';

const ReportRow = ({ report, onView, onEdit, onDelete, onDownload }) => {
  const getOutputBadgeColor = (format) => {
    const colors = {
      pdf: 'bg-red-100 text-red-800',
      docx: 'bg-blue-100 text-blue-800',
      xlsx: 'bg-green-100 text-green-800'
    };
    return colors[format] || 'bg-gray-100 text-gray-800';
  };

  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50 transition-colors">
      {/* Report Name */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-r from-[#032D60] to-[#5932EA] rounded-lg flex items-center justify-center flex-shrink-0">
            <FileText className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="font-medium text-gray-900">{report.reportName}</div>
            <div className="text-xs text-gray-500">
              Created: {new Date(report.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
      </td>

      {/* Template */}
      <td className="px-6 py-4">
        <span className="text-sm text-gray-700">{report.template}</span>
      </td>

      {/* Output Format */}
      <td className="px-6 py-4">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getOutputBadgeColor(report.outputFormat)}`}>
          {report.outputFormat.toUpperCase()}
        </span>
      </td>

      {/* Description */}
      <td className="px-6 py-4">
        <p className="text-sm text-gray-600 line-clamp-2">{report.description}</p>
      </td>

      {/* Actions */}
      <td className="px-6 py-4">
        <ReportActionsDropdown
          report={report}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
          onDownload={onDownload}
        />
      </td>
    </tr>
  );
};

export default ReportRow;