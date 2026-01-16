import { 
  FileText, 
  Building, 
  TrendingUp, 
  Globe 
} from 'lucide-react';
import { sectionAFields } from './fields/sectionA.fields';

export const brsrSectionsConfig = {
  templateId: 'brsr',
  templateName: 'BRSR Template',
  
  sections: [
    {
      id: "section_a",
      name: "Section A: General Disclosures",
      icon: FileText,
      color: "#5932EA",
      subsections: [
        { 
          id: "a1", 
          name: "A1: Details of the Listed Entity", 
          description: "Basic company information such as CIN, name, incorporation, and boundaries",
          fields: sectionAFields.a1
        },
        { 
          id: "a2", 
          name: "A2: Products/Services", 
          description: "Key business activities, top products/services, and NIC codes",
          fields: sectionAFields.a2
        },
        { 
          id: "a3", 
          name: "A3: Operations", 
          description: "Geographical footprint and markets served",
          fields: sectionAFields.a3
        },
        { 
          id: "a4", 
          name: "A4: Employees", 
          description: "Employee count, diversity, turnover, and representation",
          fields: sectionAFields.a4
        },
        { 
          id: "a5", 
          name: "A5: Holding, Subsidiary & Associate Companies", 
          description: "Group structure and shareholding details",
          fields: sectionAFields.a5
        },
        { 
          id: "a6", 
          name: "A6: CSR Details", 
          description: "CSR applicability, spend, and beneficiary data",
          fields: sectionAFields.a6
        }
      ]
    },
    {
      id: "section_b",
      name: "Section B: Management & Process Disclosures",
      icon: Building,
      color: "#0467AE",
      subsections: [
        { 
          id: "b1", 
          name: "B1: Policy Adoption", 
          description: "Policies aligned with the 9 NGRBC principles",
          fields: [] // TODO: Add fields later
        },
        { 
          id: "b2", 
          name: "B2: Policy Deployment", 
          description: "Implementation and supply chain coverage",
          fields: []
        },
        { 
          id: "b3", 
          name: "B3: Certifications & Codes", 
          description: "Relevant ISO, Fairtrade, and GRI certifications",
          fields: []
        },
        { 
          id: "b4", 
          name: "B4: Targets & Performance", 
          description: "ESG targets and achievement status",
          fields: []
        },
        { 
          id: "b5", 
          name: "B5: Governance & Oversight", 
          description: "ESG committee structure and board oversight",
          fields: []
        },
        { 
          id: "b6", 
          name: "B6: Policy Review & Assurance", 
          description: "Review frequency, process, and external assessments",
          fields: []
        },
        { 
          id: "b7", 
          name: "B7: Policy Gaps", 
          description: "Identified missing or under-development policies",
          fields: []
        }
      ]
    },
    {
      id: "section_c",
      name: "Section C: Principle-wise Performance Disclosures",
      icon: TrendingUp,
      color: "#56ab2f",
      subsections: [
        { 
          id: "c1", 
          name: "C1: Principle 1 – Ethics, Transparency & Accountability", 
          description: "Ethics training, whistleblower, and corruption-related data",
          fields: []
        },
        { 
          id: "c2", 
          name: "C2: Principle 2 – Product Lifecycle Sustainability", 
          description: "Lifecycle assessments and eco-design efforts",
          fields: []
        },
        { 
          id: "c3", 
          name: "C3: Principle 3 – Employee Well-being", 
          description: "Health, safety, and training initiatives",
          fields: []
        },
        { 
          id: "c4", 
          name: "C4: Principle 4 – Stakeholder Engagement", 
          description: "Engagement mapping and grievance handling",
          fields: []
        },
        { 
          id: "c5", 
          name: "C5: Principle 5 – Human Rights & Diversity", 
          description: "Equal opportunity, POSH data, and child labour prevention",
          fields: []
        },
        { 
          id: "c6", 
          name: "C6: Principle 6 – Environmental Management", 
          description: "Energy, water, emissions, waste, and compliance",
          fields: []
        },
        { 
          id: "c7", 
          name: "C7: Principle 7 – Responsible Public Policy Advocacy", 
          description: "Memberships and transparency in advocacy",
          fields: []
        },
        { 
          id: "c8", 
          name: "C8: Principle 8 – Inclusive Growth & Equitable Development", 
          description: "CSR outcomes, MSME sourcing, and rural development",
          fields: []
        },
        { 
          id: "c9", 
          name: "C9: Principle 9 – Customer Relations & Value", 
          description: "Customer satisfaction, data privacy, and labelling",
          fields: []
        }
      ]
    },
    {
      id: "section_d",
      name: "Section D: BRSR Core Metrics",
      icon: Globe,
      color: "#30cfd0",
      subsections: [
        { 
          id: "core1", 
          name: "D1: Greenhouse Gas (GHG) Footprint", 
          description: "Scope 1 & 2 emissions and intensity per revenue",
          fields: []
        },
        { 
          id: "core2", 
          name: "D2: Water Footprint", 
          description: "Consumption, recycling, and discharge data",
          fields: []
        },
        { 
          id: "core3", 
          name: "D3: Energy Footprint", 
          description: "Energy mix, renewables, and total energy use",
          fields: []
        },
        { 
          id: "core4", 
          name: "D4: Embracing Circularity (Waste Management)", 
          description: "Waste disposal, recycling %, and intensity ratios",
          fields: []
        },
        { 
          id: "core5", 
          name: "D5: Enhancing Employee Well-being & Safety", 
          description: "LTIFR, injury rates, and welfare spending",
          fields: []
        },
        { 
          id: "core6", 
          name: "D6: Enabling Gender Diversity in Business", 
          description: "Women in workforce and gender pay gap",
          fields: []
        },
        { 
          id: "core7", 
          name: "D7: Enabling Inclusive Development", 
          description: "CSR spend, rural jobs, and MSME sourcing",
          fields: []
        },
        { 
          id: "core8", 
          name: "D8: Fairness in Customer & Supplier Engagement", 
          description: "Supplier fairness and MSME payment cycles",
          fields: []
        },
        { 
          id: "core9", 
          name: "D9: Open-ness of Business", 
          description: "Business concentration and related-party transparency",
          fields: []
        }
      ]
    }
  ]
};

export const getAllBRSRSubsections = () => {
  const allSubsections = [];
  brsrSectionsConfig.sections.forEach(section => {
    section.subsections.forEach(subsection => {
      allSubsections.push({
        ...subsection,
        sectionId: section.id,
        sectionName: section.name,
        sectionColor: section.color
      });
    });
  });
  return allSubsections;
};

export const getBRSRSubsectionById = (subsectionId) => {
  for (const section of brsrSectionsConfig.sections) {
    const subsection = section.subsections.find(sub => sub.id === subsectionId);
    if (subsection) {
      return {
        ...subsection,
        sectionId: section.id,
        sectionName: section.name,
        sectionColor: section.color
      };
    }
  }
  return null;
};