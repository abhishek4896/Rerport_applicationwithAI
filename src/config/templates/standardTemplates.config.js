
import { 
  FileText, 
  Globe, 
  Building2, 
  TrendingUp,
  Palette
} from 'lucide-react';

export const standardTemplatesConfig = [
  {
    id: 'brsr',
    reportName: 'BRSR Template',
    reportValue: 'brsr_report',
    description: 'Business Responsibility and Sustainability Report as per SEBI guidelines',
    category: 'Compliance',
    icon: FileText,
    color: 'blue'
  },
  {
    id: 'esrs',
    reportName: 'ESRS Template',
    reportValue: 'esrs_report',
    description: 'European Sustainability Reporting Standards for comprehensive ESG disclosure',
    category: 'Compliance',
    icon: Globe,
    color: 'green'
  },
  {
    id: 'csrd',
    reportName: 'CSRD Template',
    reportValue: 'csrd_report',
    description: 'Corporate Sustainability Reporting Directive compliance template',
    category: 'Compliance',
    icon: Building2,
    color: 'purple'
  },
  {
    id: 'annual',
    reportName: 'Annual Report Template',
    reportValue: 'annual_report',
    description: 'Comprehensive annual business and financial report template',
    category: 'Standard',
    icon: TrendingUp,
    color: 'orange'
  }
];

export const customTemplateIcon = Palette;