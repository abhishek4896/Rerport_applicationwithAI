export const reportsTableConfig = {
  columns: [
    {
      key: 'reportName',
      label: 'Report Name',
      width: '25%',
      sortable: true
    },
    {
      key: 'template',
      label: 'Template',
      width: '20%',
      sortable: true
    },
    {
      key: 'output',
      label: 'Output',
      width: '15%',
      sortable: true
    },
    {
      key: 'description',
      label: 'Description',
      width: '30%',
      sortable: false
    },
    {
      key: 'actions',
      label: 'Actions',
      width: '10%',
      sortable: false
    }
  ],
  
  filters: {
    outputFormats: [
      { value: 'all', label: 'All Formats' },
      { value: 'pdf', label: 'PDF' },
      { value: 'docx', label: 'Word' },
      { value: 'xlsx', label: 'Excel' }
    ],
    templates: [
      { value: 'all', label: 'All Templates' },
      { value: 'brsr', label: 'BRSR' },
      { value: 'gri', label: 'GRI' },
      { value: 'sasb', label: 'SASB' }
    ]
  },
  
  itemsPerPage: 10,
  
  // ✅ ADD DUMMY DATA HERE
  dummyData: [
    {
      id: 'report_001',
      reportName: 'Q4 2024 BRSR Report',
      template: 'BRSR',
      outputFormat: 'pdf',
      description: 'Quarterly Business Responsibility and Sustainability Report for FY 2024',
      createdAt: '2024-12-20T10:30:00.000Z'
    },
    {
      id: 'report_002',
      reportName: 'Annual ESG Disclosure 2024',
      template: 'GRI',
      outputFormat: 'docx',
      description: 'Comprehensive ESG report following GRI framework',
      createdAt: '2024-12-15T14:20:00.000Z'
    },
    {
      id: 'report_003',
      reportName: 'Carbon Footprint Analysis',
      template: 'Custom',
      outputFormat: 'xlsx',
      description: 'Detailed carbon emissions analysis for 2024',
      createdAt: '2024-12-10T09:15:00.000Z'
    },
    {
      id: 'report_004',
      reportName: 'Supplier Sustainability Assessment',
      template: 'BRSR',
      outputFormat: 'pdf',
      description: 'Supply chain sustainability evaluation report',
      createdAt: '2024-12-05T16:45:00.000Z'
    },
    {
      id: 'report_005',
      reportName: 'Water Usage Report 2024',
      template: 'Custom',
      outputFormat: 'pdf',
      description: 'Annual water consumption and conservation metrics',
      createdAt: '2024-11-28T11:00:00.000Z'
    }
  ]
};