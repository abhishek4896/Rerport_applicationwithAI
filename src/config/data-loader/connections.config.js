export const dataLoaderConnections = [
  {
    id: 'expression-builder',
    name: 'Expression Builder',
    type: 'expression-engine',
    status: 'connected',
    url: 'http://localhost:4001',
    
    description: 'Full-stack data loader application with expression evaluation capabilities',
    
    // Backend Information
    backend: {
      framework: 'NestJS',
      port: 4001,
      features: [
        'Connections: Database connection management',
        'Domain: Domain/tenant management',
        'Datasource: Data source configuration',
        'Data Definition: Schema and data structure definitions',
        'Transformation: Data transformation logic',
        'Expression Engine: Dynamic expression evaluation',
        'Bull Queue: Background job processing',
        'Schedule: Cron job scheduling'
      ],
      database: ['PostgreSQL (primary)', 'MongoDB', 'MySQL'],
      authentication: 'JWT',
      logging: 'Winston',
      otherFeatures: ['Error handling', 'Throttling', 'CORS enabled']
    },
    
    // Frontend Information
    frontend: {
      framework: 'React 19 + Vite',
      port: 5173,
      technologies: [
        'Emitrix UI Components',
        'React Router',
        'Tailwind CSS'
      ]
    },
    
    // Available Expressions
    expressions: [
      {
        type: 'Field Expression',
        description: 'Evaluate expressions on individual fields',
        icon: '📝'
      },
      {
        type: 'Table Expression',
        description: 'Evaluate expressions on entire tables',
        icon: '📊'
      }
    ],
    
    // API Configuration
    api: {
      credentials: 'Enabled',
      methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'],
      headers: ['Content-Type', 'Authorization'],
      baseUrl: 'http://localhost:4001'
    }
  }
];