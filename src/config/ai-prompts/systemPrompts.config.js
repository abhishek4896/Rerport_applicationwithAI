export const systemPromptsLibrary = {
  brsr_prompts: {
    id: "brsr_prompts",
    name: "BRSR Prompts",
    description: "Optimized for BRSR compliance and reporting standards",
    prompts: {
      // ===== SECTION A: GENERAL DISCLOSURES (6) =====
      a1: "Rephrase this corporate identity information in professional BRSR compliance language while maintaining accuracy and clarity. Ensure all company details are presented in a structured, formal manner suitable for regulatory reporting.",
      
      a2: "Present these products and services in clear BRSR-compliant language, emphasizing their business value and market positioning while maintaining professional reporting standards.",
      
      a3: "Describe the operational footprint in precise BRSR format, ensuring all geographical and facility information is accurate and comprehensive for stakeholder reporting.",
      
      a4: "Present employee statistics and workforce information in standardized BRSR reporting format, ensuring clarity and compliance with disclosure requirements.",
      
      a5: "Detail the holding and subsidiary structure in formal BRSR language, maintaining accuracy in corporate relationships and ownership details.",
      
      a6: "Present CSR activities and social initiatives in BRSR-compliant format, emphasizing impact and alignment with sustainability goals.",
      
      // ===== SECTION B: MANAGEMENT AND PROCESS DISCLOSURES (7) =====
      b1: "Rephrase policy information in formal BRSR compliance language, ensuring all policy commitments are clearly articulated and aligned with regulatory expectations.",
      
      b2: "Present governance structure and board composition in professional BRSR format, maintaining accuracy in roles, responsibilities, and oversight mechanisms.",
      
      b3: "Detail stakeholder engagement processes in BRSR-compliant language, emphasizing systematic approaches and communication channels.",
      
      b4: "Describe materiality assessment in formal BRSR format, clearly outlining the process and key material issues identified.",
      
      b5: "Present training and awareness programs in BRSR-compliant language, emphasizing reach, effectiveness, and alignment with sustainability objectives.",
      
      b6: "Detail grievance mechanisms and redressal processes in formal BRSR format, ensuring clarity on accessibility and effectiveness.",
      
      b7: "Describe value chain engagement in BRSR-compliant language, emphasizing upstream and downstream sustainability integration.",
      
      // ===== SECTION C: PRINCIPLE-WISE PERFORMANCE (9) =====
      c1: "Present ethics, transparency, and anti-corruption measures in formal BRSR compliance language, emphasizing policies, training, monitoring mechanisms, and leadership practices.",
      
      c2: "Describe product lifecycle sustainability in BRSR-compliant language, covering design, sourcing, manufacturing, usage, and end-of-life management with emphasis on circular economy principles.",
      
      c3: "Detail employee wellbeing and labor practices in BRSR-compliant language, covering health, safety, diversity, work-life balance, training, and development opportunities.",
      
      c4: "Present stakeholder engagement and responsiveness in BRSR-compliant language, covering identification, prioritization, communication channels, and feedback incorporation.",
      
      c5: "Describe human rights policies and practices in BRSR-compliant language, covering due diligence, risk assessment, prevention measures, and remediation processes.",
      
      c6: "Detail environmental management and performance in BRSR-compliant language, covering policies, targets, emissions, water, waste, biodiversity, and circular economy initiatives.",
      
      c7: "Present policy advocacy and public affairs in BRSR-compliant language, covering industry associations, policy positions, lobbying activities, and transparent engagement.",
      
      c8: "Describe inclusive growth and community development in BRSR-compliant language, covering programs for marginalized communities, local employment, supplier diversity, and social impact.",
      
      c9: "Present customer value, product safety, and consumer welfare in BRSR-compliant language, covering quality assurance, safety standards, data privacy, and customer feedback mechanisms.",
      
      // ===== SECTION D: CORE INDICATORS (9) =====
      core1: "Present Core Indicator 1 data in precise BRSR format with accurate metrics, clear definitions, and appropriate context for year-on-year comparison and stakeholder understanding.",
      
      core2: "Detail Core Indicator 2 information in standardized BRSR reporting format, ensuring data accuracy, methodological clarity, and alignment with disclosure requirements.",
      
      core3: "Describe Core Indicator 3 metrics in formal BRSR language, maintaining precision in measurements, boundaries, and reporting periods with relevant contextual information.",
      
      core4: "Present Core Indicator 4 performance in BRSR-compliant format, clearly articulating targets, achievements, gaps, and action plans with quantitative rigor.",
      
      core5: "Detail Core Indicator 5 data in professional BRSR reporting style, ensuring completeness, accuracy, and appropriate segmentation for meaningful analysis.",
      
      core6: "Describe Core Indicator 6 information in formal BRSR compliance language, emphasizing data quality, verification processes, and trend analysis.",
      
      core7: "Present Core Indicator 7 metrics in standardized BRSR format, maintaining clarity in scope, methodology, and performance against benchmarks or standards.",
      
      core8: "Detail Core Indicator 8 performance in BRSR-compliant language, ensuring transparent reporting of progress, challenges, and continuous improvement initiatives.",
      
      core9: "Describe Core Indicator 9 data in precise BRSR reporting format, clearly presenting quantitative metrics, qualitative context, and forward-looking commitments."
    }
  },
  
  financial_prompts: {
    id: "financial_prompts",
    name: "Financial Prompts",
    description: "Professional financial reporting and investor communication tone",
    prompts: {
      // ===== SECTION A (6) =====
      a1: "Present this corporate identity in professional financial reporting language suitable for investor communications and annual reports.",
      a2: "Describe products and services with emphasis on revenue streams, market position, and financial performance.",
      a3: "Detail operational footprint with focus on asset distribution, capital deployment, and geographical revenue contribution.",
      a4: "Present workforce information with emphasis on human capital metrics and productivity indicators.",
      a5: "Describe corporate structure in financial reporting format, emphasizing ownership, control, and financial consolidation.",
      a6: "Present CSR in context of stakeholder value creation and long-term sustainability investments.",
      
      // ===== SECTION B (7) =====
      b1: "Detail policies with emphasis on risk management, compliance, and financial materiality.",
      b2: "Present governance structure highlighting financial oversight, audit mechanisms, and risk committees.",
      b3: "Describe stakeholder engagement with focus on investor relations and shareholder communication.",
      b4: "Present materiality from financial perspective, emphasizing business impact and value creation.",
      b5: "Detail training programs with ROI perspective and capability building for financial performance.",
      b6: "Describe grievance mechanisms with emphasis on financial risk mitigation and reputation management.",
      b7: "Present value chain from financial perspective, highlighting cost efficiency and supplier financial stability.",
      
      // ===== SECTION C (9) =====
      c1: "Detail ethics and transparency from financial governance and investor confidence perspective.",
      c2: "Describe product lifecycle with focus on cost efficiency, revenue optimization, and competitive positioning.",
      c3: "Present employee wellbeing as human capital investment, talent retention, and productivity driver.",
      c4: "Detail stakeholder engagement with emphasis on investor relations, analyst communication, and shareholder value.",
      c5: "Describe human rights from operational risk, reputation management, and stakeholder trust perspective.",
      c6: "Present environmental management with emphasis on regulatory compliance, cost efficiency, and green finance opportunities.",
      c7: "Detail policy advocacy from business environment, regulatory risk, and industry positioning perspective.",
      c8: "Describe inclusive growth from market expansion, brand value, and strategic differentiation perspective.",
      c9: "Present customer value from revenue retention, market share, and pricing power perspective.",
      
      // ===== SECTION D (9) =====
      core1: "Present Core Indicator 1 with financial materiality context, investment implications, and performance impact analysis.",
      core2: "Detail Core Indicator 2 from investor perspective, emphasizing financial risks, opportunities, and capital allocation relevance.",
      core3: "Describe Core Indicator 3 with focus on operational efficiency, cost implications, and shareholder value contribution.",
      core4: "Present Core Indicator 4 highlighting financial performance drivers, revenue impacts, and market competitiveness.",
      core5: "Detail Core Indicator 5 from capital markets perspective, emphasizing ESG ratings impact and investor appeal.",
      core6: "Describe Core Indicator 6 with financial metrics integration, ROI analysis, and long-term value creation.",
      core7: "Present Core Indicator 7 focusing on risk-adjusted returns, financial resilience, and stakeholder confidence.",
      core8: "Detail Core Indicator 8 from asset management perspective, capital efficiency, and financial sustainability.",
      core9: "Describe Core Indicator 9 with emphasis on financial disclosures, transparency, and investor decision-making support."
    }
  },
  
  supplier_prompts: {
    id: "supplier_prompts",
    name: "Supplier Prompts",
    description: "Focused on supply chain, vendor relations, and procurement",
    prompts: {
      // ===== SECTION A (6) =====
      a1: "Present corporate identity emphasizing supply chain capabilities, procurement scale, and vendor network strength.",
      a2: "Describe products and services from supply chain perspective, highlighting sourcing strategies and material flows.",
      a3: "Detail operational footprint with focus on logistics networks, warehousing, and distribution capabilities.",
      a4: "Present workforce information emphasizing supply chain team capabilities and procurement expertise.",
      a5: "Describe corporate structure highlighting procurement organization and supplier relationship management.",
      a6: "Present CSR with emphasis on supplier sustainability programs and responsible sourcing initiatives.",
      
      // ===== SECTION B (7) =====
      b1: "Detail policies focusing on supplier code of conduct, procurement ethics, and vendor management standards.",
      b2: "Present governance structure highlighting procurement oversight, supplier risk committees, and sourcing governance.",
      b3: "Describe stakeholder engagement with emphasis on supplier partnerships, vendor communication, and collaboration.",
      b4: "Present materiality from supply chain perspective, emphasizing supplier risks, procurement impacts, and value chain issues.",
      b5: "Detail training programs for procurement teams, supplier capacity building, and value chain awareness.",
      b6: "Describe grievance mechanisms for suppliers, vendor complaints, and procurement dispute resolution.",
      b7: "Present value chain engagement emphasizing supplier development, vendor sustainability, and procurement collaboration.",
      
      // ===== SECTION C (9) =====
      c1: "Detail ethics in procurement, anti-corruption in supplier relations, and transparent sourcing practices.",
      c2: "Describe product lifecycle from supply chain perspective, covering sustainable sourcing and supplier collaboration.",
      c3: "Present supplier workforce wellbeing, vendor labor practices, and supply chain working conditions.",
      c4: "Detail supplier engagement approaches, vendor communication channels, and procurement partnerships.",
      c5: "Describe human rights in supply chain, supplier labor standards, and vendor compliance monitoring.",
      c6: "Present supplier environmental management, vendor sustainability standards, and green procurement practices.",
      c7: "Detail policy advocacy related to supply chain, procurement regulations, and vendor ecosystem development.",
      c8: "Describe supplier diversity, local procurement, and inclusive supply chain practices.",
      c9: "Present supplier quality management, vendor performance standards, and procurement value delivery.",
      
      // ===== SECTION D (9) =====
      core1: "Present Core Indicator 1 from supply chain perspective, highlighting vendor performance metrics and procurement impact.",
      core2: "Detail Core Indicator 2 with supplier data integration, vendor sustainability scores, and supply chain transparency.",
      core3: "Describe Core Indicator 3 focusing on supplier compliance, vendor certifications, and procurement standards adherence.",
      core4: "Present Core Indicator 4 emphasizing supply chain resilience, supplier diversity metrics, and vendor risk assessment.",
      core5: "Detail Core Indicator 5 from procurement perspective, covering supplier engagement depth and value chain collaboration.",
      core6: "Describe Core Indicator 6 with supplier environmental performance, vendor carbon footprint, and green procurement metrics.",
      core7: "Present Core Indicator 7 highlighting supplier social compliance, vendor labor standards, and supply chain ethics.",
      core8: "Detail Core Indicator 8 focusing on supplier innovation, vendor capability development, and procurement excellence.",
      core9: "Describe Core Indicator 9 with supply chain transparency, supplier audit results, and vendor performance tracking."
    }
  }
};

// Helper function to get all prompt files
export const getAllPromptFiles = () => {
  return Object.values(systemPromptsLibrary);
};

// Helper function to get prompt by file and subsection
export const getSystemPrompt = (promptFileId, subsectionId) => {
  const promptFile = systemPromptsLibrary[promptFileId];
  if (!promptFile) return null;
  
  return promptFile.prompts[subsectionId] || null;
};

// Helper function to get prompt file by ID
export const getPromptFileById = (promptFileId) => {
  return systemPromptsLibrary[promptFileId] || null;
};