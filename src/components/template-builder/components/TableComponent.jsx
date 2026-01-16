import React, { useState } from 'react';
import { Plus, Trash2, Link2, X } from 'lucide-react';
import Button from '../../ui/Button';
import { TableExpressionBuilder } from '@emitrix-io/expression-builder-ui'; // ✅ IMPORT

const TableComponent = ({ component, onUpdate }) => {
  const [tableData, setTableData] = useState(
    component.content || {
      headers: ['Column 1', 'Column 2'],
      rows: [
        ['Data 1', 'Data 2'],
        ['Data 3', 'Data 4']
      ]
    }
  );
  const [isExpression, setIsExpression] = useState(component.isExpression || false);
  const [expressionValue, setExpressionValue] = useState(component.expressionValue || null); // ✅ NEW
  const [showTableBuilder, setShowTableBuilder] = useState(false); // ✅ NEW

  const handleHeaderChange = (index, value) => {
    const newHeaders = [...tableData.headers];
    newHeaders[index] = value;
    const updated = { ...tableData, headers: newHeaders };
    setTableData(updated);
    onUpdate({ content: updated });
  };

  const handleCellChange = (rowIndex, colIndex, value) => {
    const newRows = [...tableData.rows];
    newRows[rowIndex][colIndex] = value;
    const updated = { ...tableData, rows: newRows };
    setTableData(updated);
    onUpdate({ content: updated });
  };

  const addColumn = () => {
    const newHeaders = [...tableData.headers, `Column ${tableData.headers.length + 1}`];
    const newRows = tableData.rows.map(row => [...row, '']);
    const updated = { headers: newHeaders, rows: newRows };
    setTableData(updated);
    onUpdate({ content: updated });
  };

  const addRow = () => {
    const newRow = Array(tableData.headers.length).fill('');
    const updated = { ...tableData, rows: [...tableData.rows, newRow] };
    setTableData(updated);
    onUpdate({ content: updated });
  };

  const removeColumn = (index) => {
    if (tableData.headers.length <= 1) return;
    const newHeaders = tableData.headers.filter((_, i) => i !== index);
    const newRows = tableData.rows.map(row => row.filter((_, i) => i !== index));
    const updated = { headers: newHeaders, rows: newRows };
    setTableData(updated);
    onUpdate({ content: updated });
  };

  const removeRow = (index) => {
    if (tableData.rows.length <= 1) return;
    const newRows = tableData.rows.filter((_, i) => i !== index);
    const updated = { ...tableData, rows: newRows };
    setTableData(updated);
    onUpdate({ content: updated });
  };

  // ✅ NEW: Handle Table Expression Save
  const handleTableExpressionSave = (value) => {
    console.log('💾 Table expression saved:', value);
    setExpressionValue(value);
    setIsExpression(true);
    if (onUpdate) {
      onUpdate({ 
        expressionValue: value,
        isExpression: true 
      });
    }
    setShowTableBuilder(false);
  };

  // ✅ NEW: Handle Table Expression Change
  const handleTableExpressionChange = (value) => {
    console.log('📝 Table expression changed:', value);
    setExpressionValue(value);
  };

  // ✅ UPDATED: Toggle Table Expression Builder
  const handleMapToExpression = () => {
    if (isExpression) {
      // Unmap
      setIsExpression(false);
      setExpressionValue(null);
      if (onUpdate) {
        onUpdate({ 
          expressionValue: null,
          isExpression: false 
        });
      }
    } else {
      // Open Table Expression Builder
      setShowTableBuilder(true);
    }
  };

  return (
    <div className="space-y-3">
      {/* Table */}
      <div className="overflow-x-auto bg-white rounded border border-gray-300">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              {tableData.headers.map((header, index) => (
                <th key={index} className="border border-gray-300 p-2 relative group">
                  <input
                    type="text"
                    value={header}
                    onChange={(e) => handleHeaderChange(index, e.target.value)}
                    className="w-full bg-transparent font-medium text-center focus:outline-none focus:ring-1 focus:ring-[#032D60] rounded px-1"
                  />
                  {tableData.headers.length > 1 && (
                    <button
                      onClick={() => removeColumn(index)}
                      className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 p-0.5 bg-red-100 text-red-600 rounded hover:bg-red-200 transition-all"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableData.rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="group">
                {row.map((cell, colIndex) => (
                  <td key={colIndex} className="border border-gray-300 p-2">
                    <input
                      type="text"
                      value={cell}
                      onChange={(e) => handleCellChange(rowIndex, colIndex, e.target.value)}
                      className="w-full bg-transparent focus:outline-none focus:ring-1 focus:ring-[#032D60] rounded px-1"
                    />
                  </td>
                ))}
                {tableData.rows.length > 1 && (
                  <td className="border border-gray-300 p-1 bg-gray-50">
                    <button
                      onClick={() => removeRow(rowIndex)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-red-600 hover:bg-red-50 rounded transition-all"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Table Actions */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="xs"
          onClick={addRow}
        >
          <Plus className="w-3 h-3 mr-1" />
          Add Row
        </Button>
        <Button
          variant="outline"
          size="xs"
          onClick={addColumn}
        >
          <Plus className="w-3 h-3 mr-1" />
          Add Column
        </Button>
        <div className="flex-1" />
        <Button
          variant={isExpression ? 'primary' : 'outline'}
          size="xs"
          onClick={handleMapToExpression}
        >
          <Link2 className="w-3 h-3 mr-1" />
          {isExpression ? 'Unmap Expression' : 'Map to Expression'}
        </Button>
      </div>

      {/* ✅ Table Expression Builder Modal */}
      {showTableBuilder && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50">
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative bg-white rounded-lg shadow-xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
                <h3 className="text-lg font-semibold text-gray-900">
                  Table Expression Builder
                </h3>
                <button
                  onClick={() => setShowTableBuilder(false)}
                  className="p-1 hover:bg-gray-200 rounded transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* Table Expression Builder */}
              <div className="p-4">
                <TableExpressionBuilder
                  apiBaseUrl="http://localhost:4001"
                  value={expressionValue}
                  onChange={handleTableExpressionChange}
                  onSave={handleTableExpressionSave}
                  showTestPanel={true}
                  placeholder="Click the settings icon to configure table query..."
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TableComponent;
