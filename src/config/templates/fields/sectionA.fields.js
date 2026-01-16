// src/config/templates/fields/sectionA.fields.js

export const sectionAFields = {
  a1: [
    { 
      id: "cin", 
      label: "Corporate Identity Number (CIN)", 
      type: "text", 
      placeholder: "Enter CIN",
      required: true 
    },
    { 
      id: "listed_entity_name", 
      label: "Name of the Listed Entity", 
      type: "text",
      placeholder: "Enter entity name",
      required: true 
    },
    { 
      id: "year_of_incorporation", 
      label: "Year of Incorporation", 
      type: "number",
      placeholder: "e.g., 2020",
      required: true 
    },
    { 
      id: "registered_office_address", 
      label: "Registered Office Address", 
      type: "textarea",
      placeholder: "Enter complete address",
      required: true 
    },
    { 
      id: "corporate_address", 
      label: "Corporate Address", 
      type: "textarea",
      placeholder: "Enter corporate address",
      required: false 
    },
    { 
      id: "email", 
      label: "E-mail", 
      type: "email",
      placeholder: "contact@company.com",
      required: true 
    },
    { 
      id: "telephone", 
      label: "Telephone", 
      type: "tel",
      placeholder: "+91-XXX-XXXXXXX",
      required: true 
    },
    { 
      id: "website", 
      label: "Website", 
      type: "url",
      placeholder: "https://www.company.com",
      required: true 
    },
    { 
      id: "financial_year", 
      label: "Financial Year for Reporting", 
      type: "text",
      placeholder: "e.g., FY 2023-24",
      required: true 
    },
    { 
      id: "stock_exchange_name", 
      label: "Name of Stock Exchange(s)", 
      type: "text",
      placeholder: "e.g., BSE, NSE",
      required: true 
    },
    { 
      id: "paid_up_capital", 
      label: "Paid-up Capital (INR)", 
      type: "number",
      placeholder: "Enter amount in INR",
      required: true 
    },
    { 
      id: "contact_person_name", 
      label: "Name of Contact Person", 
      type: "text",
      placeholder: "Enter name",
      required: true 
    },
    { 
      id: "contact_person_phone", 
      label: "Contact Person Telephone", 
      type: "tel",
      placeholder: "+91-XXX-XXXXXXX",
      required: true 
    },
    { 
      id: "contact_person_email", 
      label: "Contact Person E-mail", 
      type: "email",
      placeholder: "contact.person@company.com",
      required: true 
    },
    { 
      id: "reporting_boundary", 
      label: "Reporting Boundary", 
      type: "select",
      options: [
        { value: "standalone", label: "Standalone" },
        { value: "consolidated", label: "Consolidated" },
        { value: "both", label: "Both" }
      ],
      placeholder: "Select boundary",
      required: true 
    },
    { 
      id: "assurance_provider", 
      label: "Name of Assurance Provider", 
      type: "text",
      placeholder: "Enter assurance provider name",
      required: false 
    }
  ],
  
  a2: [
    { 
      id: "business_activities", 
      label: "Main Business Activities", 
      type: "textarea",
      placeholder: "Describe main business activities",
      required: true 
    },
    { 
      id: "products_services", 
      label: "Products/Services", 
      type: "textarea",
      placeholder: "List main products or services",
      required: true 
    },
    { 
      id: "nic_codes", 
      label: "NIC Codes", 
      type: "text",
      placeholder: "e.g., 2710, 2732",
      required: true 
    },
    { 
      id: "turnover_percentage", 
      label: "% of Total Turnover", 
      type: "number",
      placeholder: "e.g., 85",
      required: true 
    }
  ],

  a3: [
    { 
      id: "locations_national", 
      label: "Number of National Locations", 
      type: "number",
      placeholder: "Enter number",
      required: true 
    },
    { 
      id: "locations_international", 
      label: "Number of International Locations", 
      type: "number",
      placeholder: "Enter number",
      required: false 
    },
    { 
      id: "markets_served", 
      label: "Markets Served", 
      type: "textarea",
      placeholder: "List countries/regions",
      required: true 
    }
  ],

  a4: [
    { 
      id: "total_employees", 
      label: "Total Employees", 
      type: "number",
      placeholder: "Enter total count",
      required: true 
    },
    { 
      id: "male_employees", 
      label: "Male Employees", 
      type: "number",
      placeholder: "Enter count",
      required: true 
    },
    { 
      id: "female_employees", 
      label: "Female Employees", 
      type: "number",
      placeholder: "Enter count",
      required: true 
    },
    { 
      id: "permanent_employees", 
      label: "Permanent Employees", 
      type: "number",
      placeholder: "Enter count",
      required: true 
    },
    { 
      id: "temporary_employees", 
      label: "Temporary Employees", 
      type: "number",
      placeholder: "Enter count",
      required: true 
    }
  ],

  a5: [
    { 
      id: "holding_company", 
      label: "Holding Company Name", 
      type: "text",
      placeholder: "Enter holding company name",
      required: false 
    },
    { 
      id: "subsidiary_companies", 
      label: "Subsidiary Companies", 
      type: "textarea",
      placeholder: "List all subsidiaries",
      required: false 
    },
    { 
      id: "associate_companies", 
      label: "Associate Companies", 
      type: "textarea",
      placeholder: "List all associates",
      required: false 
    }
  ],

  a6: [
    { 
      id: "csr_applicable", 
      label: "CSR Applicable (Yes/No)", 
      type: "select",
      options: [
        { value: "yes", label: "Yes" },
        { value: "no", label: "No" }
      ],
      required: true 
    },
    { 
      id: "csr_spend_required", 
      label: "CSR Spend Required (INR)", 
      type: "number",
      placeholder: "Enter amount",
      required: false 
    },
    { 
      id: "csr_spend_actual", 
      label: "Actual CSR Spend (INR)", 
      type: "number",
      placeholder: "Enter amount",
      required: false 
    }
  ]
};