import React, { useRef } from 'react';
import { X, Download, FileText } from 'lucide-react';
import html2pdf from 'html2pdf.js';
import PreviewPage from './PreviewPage';
import PreviewSection from './PreviewSection';
import Button from '../../ui/Button';
import './preview.css';

const PreviewModal = ({ templateData, onClose }) => {
  const previewRef = useRef(null);

  const {
    templateName = 'Untitled Template',
    description = '',
    canvasItems = []
  } = templateData || {};

  // Handle PDF Export
  const handleExportPDF = () => {
    const element = previewRef.current;
    
    const options = {
      margin: 0,
      filename: `${templateName.replace(/\s+/g, '_')}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2,
        useCORS: true,
        letterRendering: true
      },
      jsPDF: { 
        unit: 'mm', 
        format: 'a4', 
        orientation: 'portrait' 
      },
      pagebreak: { 
        mode: ['avoid-all', 'css', 'legacy'] 
      }
    };
    
    html2pdf()
      .set(options)
      .from(element)
      .save()
      .then(() => {
        console.log('✅ PDF exported successfully');
      })
      .catch(err => {
        console.error('❌ PDF export failed:', err);
      });
  };

  // Handle Word Export (placeholder for now)
  const handleExportWord = () => {
    alert('Word export coming soon!');
    // TODO: Implement Word export
  };

  // Group sections into pages (simple approach: each section on new page if needed)
  const renderPages = () => {
    if (canvasItems.length === 0) {
      return (
        <PreviewPage pageNumber={1}>
          <div style={{ 
            textAlign: 'center', 
            paddingTop: '100px', 
            color: '#999',
            fontSize: '12pt'
          }}>
            <FileText style={{ width: '64px', height: '64px', margin: '0 auto 20px', opacity: 0.3 }} />
            <p>No content to preview</p>
            <p style={{ fontSize: '10pt', marginTop: '8px' }}>
              Add sections to your template to see them here
            </p>
          </div>
        </PreviewPage>
      );
    }

    // For now, put all sections in pages (simple version)
    // Later we can add smart page break logic
    return (
      <>
        {/* First page with title */}
        <PreviewPage pageNumber={1}>
          <div style={{ textAlign: 'center', paddingTop: '80px' }}>
            <h1 style={{ 
              fontSize: '24pt', 
              fontWeight: 'bold', 
              color: '#032D60',
              marginBottom: '16px'
            }}>
              {templateName}
            </h1>
            {description && (
              <p style={{ 
                fontSize: '12pt', 
                color: '#666',
                marginBottom: '40px',
                maxWidth: '80%',
                margin: '0 auto'
              }}>
                {description}
              </p>
            )}
            <div style={{ 
              marginTop: '60px',
              fontSize: '10pt',
              color: '#999'
            }}>
              Generated on {new Date().toLocaleDateString()}
            </div>
          </div>
        </PreviewPage>

        {/* Content pages */}
        {canvasItems.map((section, index) => (
          <PreviewPage key={section.id} pageNumber={index + 2}>
            <PreviewSection section={section} />
          </PreviewPage>
        ))}
      </>
    );
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden preview-modal-overlay" style={{ background: 'rgba(0,0,0,0.8)' }}>
      {/* Toolbar */}
      <div className="preview-toolbar bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-semibold text-gray-900">Preview</h2>
          <span className="text-sm text-gray-500">
            {templateName}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportPDF}
          >
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleExportWord}
            disabled
          >
            <FileText className="w-4 h-4 mr-2" />
            Export Word
          </Button>

          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded transition-colors"
            title="Close Preview"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Preview Content */}
      <div className="preview-container">
        <div ref={previewRef} id="preview-content">
          {renderPages()}
        </div>
      </div>
    </div>
  );
};

export default PreviewModal;