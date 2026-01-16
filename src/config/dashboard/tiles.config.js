import { 
  FileText, 
  FilePlus, 
  FileStack, 
  Palette, 
  Sparkles, 
  Database 
} from 'lucide-react';

export const tilesConfig = {
  sections: [
    {
      id: 'reports',
      title: 'Reports',
      description: 'Manage or create ESG and sustainability reports.',
      tiles: [
        {
          id: 'existing-reports',
          icon: FileText,
          title: 'Existing Reports',
          description: 'View, filter, and manage your created reports',
          buttonText: 'View Reports',
          buttonVariant: 'outline',
          action: 'existing-reports'
        },
        {
          id: 'create-report',
          icon: FilePlus,
          title: 'Create New Report',
          description: 'Start a new report from scratch',
          buttonText: 'Start',
          buttonVariant: 'primary',
          action: 'create-report'
        }
      ]
    },
    {
      id: 'templates',
      title: 'Templates',
      description: 'Browse and build templates for faster report creation.',
      tiles: [
        {
          id: 'browse-templates',
          icon: FileStack,
          title: 'Templates',
          description: 'Browse the template library',
          buttonText: 'Explore',
          buttonVariant: 'outline',
          action: 'template-browser'
        },
        // {
        //   id: 'create-template',
        //   icon: Palette,
        //   title: 'Create New Template',
        //   description: 'Build a new report template',
        //   buttonText: 'Start',
        //   buttonVariant: 'primary',
        //   action: 'template-creator'
        // }
      ]
    },
    {
      id: 'eco-ai',
      title: 'ECO-AI',
      description: 'Leverage AI to generate sustainability insights.',
      tiles: [
        {
          id: 'prompt-builder',
          icon: Sparkles,
          title: 'Prompt Builder',
          description: 'Use AI prompts to generate report content',
          buttonText: 'Launch',
          buttonVariant: 'primary',
          action: 'prompt-builder'
        }
      ]
    },
    {
      id: 'connections',
      title: 'Connections',
      description: 'Integrate and upload data from your systems.',
      tiles: [
        {
          id: 'upload-data',
          icon: Database,
          title: 'Upload & Connect Data',
          description: 'Add new data sources or integrate systems',
          buttonText: 'Connect',
          buttonVariant: 'outline',
          action: 'data-loader'
        }
      ]
    }
  ]
};