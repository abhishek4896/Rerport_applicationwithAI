import { 
  LayoutDashboard, 
  FileText, 
  FileStack, 
  Sparkles, 
  Database,
  Settings,
  HelpCircle,
  Eye,
  FilePlus,
  Palette,
  Wand2,
  Upload,
  FolderOpen 
} from 'lucide-react';

export const navigationConfig = {
  main: [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      path: 'dashboard'
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: FileText,
      badge: '3',
      children: [
        {
          id: 'existing-reports', // ✅ UPDATED ID
          label: 'Existing Reports', // ✅ UPDATED LABEL
          icon: FolderOpen, // ✅ UPDATED ICON
          path: 'existing-reports' // ✅ CORRECT PATH
        },
        {
          id: 'create-report',
          label: 'Create Report',
          icon: FilePlus,
          path: 'create-report' // ✅ FIXED PATH
        }
      ]
    },
    {
      id: 'templates',
      label: 'Templates',
      icon: FileStack,
      children: [
        {
          id: 'template-browser', // ✅ UPDATED ID
          label: 'Browse Templates',
          icon: Eye,
          path: 'template-browser'
        },
        // {
        //   id: 'create-template',
        //   label: 'Create Template', // ✅ FIXED TYPO
        //   icon: Palette,
        //   path: 'template-creator' // ✅ FIXED PATH
        // }
      ]
    },
    {
      id: 'eco-ai',
      label: 'ECO-AI',
      icon: Sparkles,
      children: [
        {
          id: 'prompt-builder',
          label: 'Prompt Builder',
          icon: Wand2,
          path: 'prompt-builder'
        }
      ]
    },
    {
      id: 'connections',
      label: 'Connections',
      icon: Database,
      children: [
        {
          id: 'data-loader',
          label: 'Data Loader',
          icon: Upload,
          path: 'data-loader'
        }
      ]
    }
  ],
  bottom: [
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      path: 'settings'
    },
    {
      id: 'help',
      label: 'Help',
      icon: HelpCircle,
      path: 'help'
    }
  ]
};