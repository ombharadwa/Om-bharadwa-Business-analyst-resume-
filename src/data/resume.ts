export type Experience = {
  period: string
  company: string
  location: string
  role: string
  badge?: string
  bullets: string[]
  tags: string[]
}

export type Competency = {
  index: string
  title: string
  items: string[]
}

export type Achievement = {
  value: string
  counter?: number
  suffix?: string
  title: string
  description: string
}

export type Project = {
  index: string
  domain: string
  name: string
  bullets: string[]
  tech?: string
  links?: { label: string; href: string }[]
  badge: string
  meta: string
  wide?: boolean
}

export type SubProject = {
  name: string
  detail: string
}

export const profile = {
  name: 'Om Bharadwa',
  firstName: 'Om',
  lastName: 'Bharadwa',
  title:
    'Business Analyst | Digital Transformation Consultant | AI & Data | e-Governance & Life Sciences',
  shortTitle: 'Business Analyst & Digital Transformation Consultant',
  location: 'Gandhinagar, Gujarat, India',
  bio: 'Business Analyst and technology founder with 4+ years of experience (Jan 2023 — Present) delivering e-governance, life sciences and healthcare IT solutions for public-sector and global enterprise clients across India and the US. Skilled in requirements discovery, process redesign, business case and cost-and-effort estimation, proposal writing, stakeholder governance and UAT through go-live. As Founder & CEO of Clarivex.AI, builds and deploys full-stack AI products from concept to production.',
  email: 'ombharadwa1336@gmail.com',
  phone: '+91 92657 86549',
  phoneHref: 'tel:+919265786549',
  linkedin: 'https://linkedin.com/in/om-bharadwa',
  linkedinLabel: 'linkedin.com/in/om-bharadwa',
  github: 'https://github.com/ombharadwa',
  githubLabel: 'github.com/ombharadwa',
  resume: 'Om_Bharadwa_Resume.pdf',
}

/** Base-aware URL for the resume PDF, so it resolves under a GitHub Pages subpath. */
export const resumeHref = `${import.meta.env.BASE_URL}${profile.resume}`

export const heroStats = [
  { value: 4, suffix: '+', label: 'Years Experience' },
  { value: 35, suffix: '%', label: 'Manual Effort Cut' },
  { value: 25, suffix: '%', label: 'Rework Reduced' },
  { value: 4, suffix: '', label: 'Zero-Defect Go-lives' },
]

export const typewriterPhrases = [
  'Business Analyst | Digital Transformation Consultant',
  'AI & Data',
  'e-Governance & Life Sciences',
  'Founder & CEO · Clarivex.AI',
  'Requirements · Process Redesign · UAT',
]

export const experience: Experience[] = [
  {
    period: 'Apr 2026 — Present',
    company: 'Silver Technologies Pvt. Ltd.',
    location: 'Ahmedabad, India',
    role: 'Business Analyst — AI Integration & Digital Government Solutions',
    badge: 'Current',
    bullets: [
      'Led discovery and functional design of AI features (document analysis, intelligent routing, OCR automation) for public-sector web and mobile portals, reducing manual processing time by ~35%.',
      'Facilitated workshops with administrative departments to convert government resolutions and SOPs into digital business logic; delivered SRS, FRS and Figma wireframes covering 50+ application workflows.',
      'Prepared Scope of Work documents, techno-commercial proposals and cost-and-effort estimates for state government agency portals.',
      'Ran weekly steering committees with department heads, translating technical blockers into business risks to keep milestones on schedule.',
      'Partnered with solution architects and DBAs to design entity-relationship schemas linking legacy backends to REST API microservices across web and mobile.',
      'Planned and executed UAT with 100+ end users using cross-platform RTM test matrices; delivered user manuals and training workshops, reducing post-launch defects by 40%.',
    ],
    tags: [
      'AI / ML',
      'e-Governance',
      'OCR Automation',
      'REST API',
      'Scope of Work',
      'Cost Estimation',
      'UAT',
      'RTM',
    ],
  },
  {
    period: '2026 — Present',
    company: 'Clarivex.AI',
    location: 'Ahmedabad, India',
    role: 'Founder & CEO',
    badge: 'Founder',
    bullets: [
      'Founded an AI-driven software and digital transformation company offering AI chatbots, automation, agents, predictive analytics, generative AI, ERP/CRM and SaaS solutions across 7+ industries.',
      "Built and deployed the company's AI platform and a custom 5.4M-parameter language model in-house, from architecture to production.",
      'Defined product vision, brand identity, go-to-market positioning, service catalog and hiring roles for the company.',
    ],
    tags: ['AI / ML', 'LLM Integration', 'Product Strategy', 'Go-to-Market', 'SaaS'],
  },
  {
    period: 'Jan 2024 — Apr 2026',
    company: 'Sarjen Systems Pvt. Ltd.',
    location: 'India',
    role: 'Business Analyst — Life Sciences & Healthcare IT Enterprise Platforms',
    bullets: [
      'Gathered and structured requirements for LIMS, QMS and Clinical Trial Management platforms for global life sciences clients, ensuring documentation met 21 CFR Part 11 and GAMP 5 validation standards.',
      'Authored 15+ BRDs and SRS documents and built interactive Figma prototypes modeling UI/UX workflows and REST API connectivity.',
      'Applied advanced SQL (joins, subqueries, stored procedures) to audit reporting flows and validate data structures, reducing data defects by 30%.',
      'Converted client briefs into prioritized epics, feature maps and BDD user stories; managed JIRA backlogs and led sprint reviews with distributed teams across India and the US.',
      'Supported pre-sales by writing Statements of Work and presenting technical showcases and proposals, contributing to 3 new contract wins.',
    ],
    tags: [
      'BRD / FRD / SRS',
      'Agile / Scrum',
      'SQL',
      'Figma',
      'JIRA',
      '21 CFR Part 11',
      'GAMP 5',
      'Pre-Sales',
    ],
  },
  {
    period: 'Jan 2023 — Dec 2023',
    company: 'Prof-Cess',
    location: 'India',
    role: 'Business Analyst — Distributed Product Team',
    bullets: [
      'Captured and mapped multi-tier application workflows and user journeys across multi-geography Agile teams; produced functional specifications, wireframes and UAT scenarios with end-to-end requirement traceability.',
      'Analyzed live application architectures to trace performance bottlenecks and delivered optimization proposals that improved page-load response and UI consistency.',
    ],
    tags: [
      'Process Mapping',
      'User Journeys',
      'UAT',
      'Traceability',
      'Performance Analysis',
    ],
  },
]

export const competencies: Competency[] = [
  {
    index: '01',
    title: 'Consulting & Strategy',
    items: [
      'Business Analysis',
      'Gap Analysis',
      'Cost-Benefit Analysis',
      'Root Cause Analysis',
      'SWOT',
      'PESTLE',
      'Business Case Development',
      'Process Redesign',
      'Digital Transformation',
      'Scope of Work & Proposal Writing',
      'Cost & Effort Estimation',
      'Pre-Sales Support',
    ],
  },
  {
    index: '02',
    title: 'Stakeholder & Change Management',
    items: [
      'Stakeholder Management',
      'Steering Committee Governance',
      'Workshop Facilitation',
      'Change Management',
      'Training & Capacity Building',
      'Client Relationship Management',
    ],
  },
  {
    index: '03',
    title: 'Delivery & Methodology',
    items: [
      'Agile',
      'Scrum',
      'Kanban',
      'Waterfall',
      'SAFe PI Planning',
      'Release Planning',
      'Backlog Management',
      'MoSCoW Prioritization',
      'Project Management',
    ],
  },
  {
    index: '04',
    title: 'Requirements & Solution Design',
    items: [
      'BRD',
      'FRD',
      'SRS',
      'User Stories (BDD/Gherkin)',
      'Use Case Modeling',
      'Requirements Traceability Matrix',
      'Workflow & Business Rule Design',
      'Role-Based Access Models',
      'Wireframing & Prototyping',
      'Figma',
      'Visio',
      'Draw.io',
      'UAT',
    ],
  },
  {
    index: '05',
    title: 'Data & Technology',
    items: [
      'SQL',
      'PostgreSQL',
      'REST API Documentation',
      'ERD',
      'DFD',
      'System Integration',
      'Power BI',
      'Advanced Excel',
      'Postman',
      'AI/ML Product Requirements',
      'LLM Integration',
      'React',
      'Next.js',
      'TypeScript',
      'Node.js / Express',
      'Prisma',
      'Chart.js',
      'Vercel',
      'Git / GitHub',
    ],
  },
  {
    index: '06',
    title: 'Industries',
    items: [
      'Government & Public Sector (e-Governance)',
      'Life Sciences',
      'Healthcare IT',
      'FinTech / BFSI',
      'EdTech',
      'E-Commerce',
      'Real Estate',
      'SaaS / Cloud',
    ],
  },
  {
    index: '07',
    title: 'Compliance',
    items: ['21 CFR Part 11', 'GAMP 5'],
  },
  {
    index: '08',
    title: 'Tools',
    items: [
      'JIRA',
      'Confluence',
      'Azure DevOps',
      'Miro',
      'Notion',
      'Trello',
      'SharePoint',
      'Microsoft Teams',
    ],
  },
]

export const achievements: Achievement[] = [
  {
    value: '25%',
    counter: 25,
    suffix: '%',
    title: 'Requirement Rework Reduced',
    description:
      'Reduced requirement rework by 25% through modular BRD/FRD templates adopted as the standard across multinational delivery teams.',
  },
  {
    value: '35%',
    counter: 35,
    suffix: '%',
    title: 'Process Efficiency Gained',
    description:
      'Improved end-user process efficiency by 20–35% by resolving navigation and structural friction in enterprise modules.',
  },
  {
    value: '4×',
    title: 'Zero-Defect Go-Lives',
    description:
      'Achieved zero critical post-go-live defects across 4 consecutive product launches by embedding RTM frameworks and test metrics.',
  },
  {
    value: '✓',
    title: 'Compliance-Ready Documentation',
    description:
      'Delivered 21 CFR Part 11 and GAMP 5 compliant audit trails and validation documents for global pharmaceutical clients.',
  },
  {
    value: '30%',
    counter: 30,
    suffix: '%',
    title: 'Data Defects Reduced',
    description:
      'Applied advanced SQL — joins, subqueries, stored procedures — to audit reporting flows and validate data structures, reducing data defects by 30%.',
  },
  {
    value: '3',
    counter: 3,
    title: 'New Contract Wins',
    description:
      'Contributed to 3 new contract wins by writing Statements of Work and presenting technical proposals and showcases.',
  },
  {
    value: '5.4M',
    title: 'Parameter Model Shipped',
    description:
      'Founded Clarivex.AI and shipped a production AI platform, including a custom language model trained from scratch, built and deployed independently.',
  },
]

export const marqueeItems = [
  'Business Analysis',
  'Business Case Development',
  'Process Redesign',
  'Stakeholder Governance',
  'BRD / FRD / SRS',
  'Requirements Traceability',
  'UAT through Go-Live',
  'SAFe PI Planning',
  'MoSCoW Prioritization',
  'SQL & Data Validation',
  'REST API Documentation',
  '21 CFR Part 11',
  'GAMP 5',
  'Government & Public Sector',
  'Life Sciences',
  'AI/ML Product Requirements',
  'LLM Integration',
  'Scope of Work & Proposals',
  'Cost & Effort Estimation',
  'React · Next.js · TypeScript',
]

export const personalProjects: Project[] = [
  {
    index: '01 / 02',
    domain: 'AI Platform · Full-Stack',
    name: 'Clarivex.AI — AI-Driven Software & Digital Transformation Platform',
    bullets: [
      'Designed and built an AI-driven software and digital transformation platform end to end as a full-stack React and TypeScript application with an Express API, deployed on Vercel with serverless handlers.',
      'Created a multi-page enterprise website covering Home, About, Services, Industries (7 sectors), Careers and Contact, with a consultation booking form, input validation, SEO metadata, light and dark themes and a responsive layout.',
      'Developed an AI Workspace with five modes (General, Research, Code & Debug, Business Strategy, Document Intelligence), multi-conversation history, model selection and file analysis for PDF, Word, Excel, source code and images.',
      'Built a floating AI assistant with voice input and text-to-speech, streaming responses over server-sent events and multi-provider LLM routing (Groq, Gemini, OpenRouter, OpenAI) with automatic fallback.',
      'Trained a 5.4M-parameter decoder-only transformer from scratch (corpus builder, BPE tokenizer, PyTorch trainer) and shipped it with a pure-TypeScript inference runtime as an offline fallback.',
      'Added production safeguards: per-client rate limiting, payload size caps, a CORS allowlist and an out-of-domain guard.',
    ],
    tech: 'React, TypeScript, Node.js, Express, Vite, PyTorch, Vercel',
    links: [
      { label: 'Live Site', href: 'https://clarivex-ai.vercel.app' },
      { label: 'Source Code', href: 'https://github.com/ombharadwa/Clarivex.AI' },
    ],
    badge: 'Founder-built',
    meta: '2026 — Present',
    wide: true,
  },
  {
    index: '02 / 02',
    domain: 'Real Estate · Full-Stack',
    name: 'Raja Dhiraj Real Estate Platform',
    bullets: [
      'Designed and built a full-stack real estate advisory platform for land and property listings in Gujarat, rebuilding a static site into a database-backed Next.js application deployed on Vercel with Neon PostgreSQL.',
      'Built a public property catalog with category and region filters, listing detail pages and an enquiry form; developed a lead-capture API with server-side validation that links each enquiry to its listing.',
      'Developed a secured admin console with password-protected login to create, edit, publish and delete listings, and to track enquiries by status with WhatsApp follow-up.',
      'Implemented bulk Excel import with a downloadable template, validation preview and row-level error reporting, updating existing listings by slug (up to 500 rows per file).',
      'Created a custom black-and-gold design system with reusable layout components and a responsive mobile layout.',
    ],
    tech: 'Next.js 16, React 19, TypeScript, Tailwind CSS 4, Prisma 7, PostgreSQL (Neon), Vercel',
    links: [
      { label: 'Live Site', href: 'https://raja-dhiraj-estate.vercel.app' },
      { label: 'Source Code', href: 'https://github.com/ombharadwa/RAJA-DHIRAJ-E-STATE' },
    ],
    badge: 'Independent',
    meta: 'Designed, built & deployed end to end',
    wide: true,
  },
]

export const professionalProjects: Project[] = [
  {
    index: '01 / 04',
    domain: 'Public Sector · AI',
    name: 'AI-Integrated e-Governance Portal',
    bullets: [
      'Led discovery and functional design of an AI-powered citizen services portal with document OCR, intelligent case routing and real-time status tracking for 50,000+ monthly users.',
      'Delivered SRS, FRS and Figma wireframes covering 50+ application workflows, plus entity-relationship schemas linking legacy backends to REST API microservices.',
      'Ran UAT with 100+ end users and delivered user manuals and training workshops, reducing post-launch defects by 40% and manual processing time by ~35%.',
    ],
    badge: 'Silver Technologies',
    meta: 'Apr 2026 — Present',
  },
  {
    index: '02 / 04',
    domain: 'Life Sciences · Pharma',
    name: 'QEdge — Quality Management System',
    bullets: [
      'Documented quality processes, document lifecycles, access hierarchies and CAPA workflow automation for a global pharmaceutical client.',
      'Produced 21 CFR Part 11 and GAMP 5 compliant audit trails and validation documentation.',
    ],
    badge: 'Sarjen Systems',
    meta: '2024 — 2026',
  },
  {
    index: '03 / 04',
    domain: 'Clinical Research · Data',
    name: 'BizNet CTM — Clinical Trial Management',
    bullets: [
      'Mapped data pipelines and validated schemas with SQL; streamlined reporting and regulatory submission workflows for multi-site trials.',
      'Applied advanced SQL (joins, subqueries, stored procedures) to audit reporting flows and reduce data defects by 30%.',
    ],
    badge: 'Sarjen Systems',
    meta: '2024 — 2026',
  },
  {
    index: '04 / 04',
    domain: 'Healthcare IT · Compliance',
    name: 'TMS — Training Management System',
    bullets: [
      'Designed compliance-aligned workflows, role-based access logic and validation schemas for an SOP-based training platform.',
      'Authored BRD and SRS documentation and Figma prototypes for the training workflows.',
    ],
    badge: 'Sarjen Systems',
    meta: '2024 — 2026',
  },
]

export const stateProgramme = {
  index: 'State Programme',
  domain: 'Government · Digital Transformation',
  name: 'State Government Digital Transformation Projects',
  description:
    'Authored Scope of Work documents, BRD, FRD, SRS, techno-commercial proposals and cost-and-effort estimates for multiple state government portals.',
  badge: 'Silver Technologies',
  meta: 'Apr 2026 — Present',
  subprojects: [
    {
      name: 'Bond Recovery & Merit-Based Work Allocation Systems — state health department',
      detail:
        'Defined multi-role workflows with approval, notice and closure stages, including bond-free certificates, bond extension and recovery pause; specified OTP-based registration, choice filling, round-wise allocation and a versioned rule engine (merit priority, category-wise reservation, tie-breaking) with audit history.',
    },
    {
      name: 'Environmental Monitoring Portal — state pollution control board',
      detail:
        'Prepared a 17-section scope covering 16 modules, and revised the proposal and cost estimate for sewage treatment plant monitoring integration, a Knowledge Sharing Platform and future real-time monitoring stations.',
    },
    {
      name: 'School Fee Regulation Portal',
      detail:
        'Scoped role-based access for 10,000+ schools, 30+ districts, multiple regional zones and state-level users, the proposal and affidavit workflow and data migration.',
    },
    {
      name: 'Yoga Board Digital Platform',
      detail:
        'Prepared the Scope of Work and proposal with separate phases and cost estimates for the citizen website, trainer portal and mobile app.',
    },
    {
      name: 'State Hackathon Platform',
      detail:
        'Scoped 14 modules for a 7-day functional MVP and mapped the participant journey from registration to unique application ID.',
    },
    {
      name: 'e-Arbitration & Case Management System / Digital Archival Records Portal',
      detail:
        'Prepared scope and proposal documents for a state tribunal case management system and a digital archival records portal modeled on a national archives portal.',
    },
    {
      name: 'Water Billing Management System',
      detail:
        'Authored BRD, FRD and a billing calculation sign-off document reconciling conflicting source documents.',
    },
    {
      name: 'Visitor Management System — state secretariat',
      detail:
        'Built a portal prototype with five role-based workspaces and a 7-role access model.',
    },
    {
      name: 'Budget Monitoring System — state health society',
      detail:
        'Designed an analytics dashboard with year-over-year comparisons and Chart.js visualizations.',
    },
  ] satisfies SubProject[],
}

export type SkillGroup = { title: string; items: string[] }

export const skillTabs: { id: string; label: string; groups: SkillGroup[] }[] = [
  {
    id: 'all',
    label: 'All',
    groups: [
      {
        title: 'Technical & Data',
        items: [
          'SQL (Joins, Subqueries, Stored Procedures)',
          'PostgreSQL',
          'REST API Documentation',
          'ERD',
          'DFD',
          'System Integration',
          'Power BI',
          'Advanced Excel',
          'Postman',
          'AI/ML Product Requirements',
          'LLM Integration',
        ],
      },
      {
        title: 'Engineering Stack',
        items: [
          'React',
          'Next.js',
          'TypeScript',
          'Node.js / Express',
          'Prisma',
          'Chart.js',
          'Vercel',
          'Git / GitHub',
        ],
      },
      {
        title: 'Solution Design',
        items: [
          'Wireframing & Prototyping',
          'Figma',
          'Visio',
          'Draw.io',
          'Use Case Modeling',
          'User Stories (BDD/Gherkin)',
        ],
      },
      {
        title: 'QA & Testing',
        items: [
          'UAT Planning & Execution',
          'Requirements Traceability Matrix',
          'Test Case Design',
          'Functional & Regression',
          'Defect Life Cycle',
          'Smoke & Sanity Testing',
        ],
      },
      {
        title: 'Tools',
        items: [
          'JIRA',
          'Confluence',
          'Azure DevOps',
          'Miro',
          'Notion',
          'Trello',
          'SharePoint',
          'Microsoft Teams',
        ],
      },
      {
        title: 'Compliance',
        items: [
          '21 CFR Part 11',
          'GAMP 5',
          'Audit Trail Management',
          'Electronic Records / Signatures',
        ],
      },
    ],
  },
  {
    id: 'tech',
    label: 'Technical & Data',
    groups: [
      {
        title: 'Data & Database',
        items: [
          'SQL (Joins, Subqueries, Stored Procedures)',
          'PostgreSQL',
          'Data Validation',
          'Entity-Relationship Diagrams (ERD)',
          'Data Flow Diagrams (DFD)',
          'System Integration',
          'Power BI',
          'Advanced Excel',
        ],
      },
      {
        title: 'Design & Integration',
        items: [
          'REST API Documentation',
          'Postman',
          'Wireframing & Prototyping',
          'Figma',
          'Visio',
          'Draw.io',
          'AI/ML Product Requirements',
          'LLM Integration',
        ],
      },
      {
        title: 'Engineering Stack',
        items: [
          'React',
          'Next.js',
          'TypeScript',
          'Node.js / Express',
          'Prisma',
          'Chart.js',
          'Vercel',
          'Git / GitHub',
        ],
      },
    ],
  },
  {
    id: 'qa',
    label: 'QA & Testing',
    groups: [
      {
        title: 'QA & Testing',
        items: [
          'UAT Planning & Execution',
          'Requirements Traceability Matrix (RTM)',
          'Test Case Design',
          'Functional & Regression Testing',
          'Cross-Platform UI/UX Verification',
          'Defect Life Cycle Management',
          'Smoke & Sanity Testing',
        ],
      },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    groups: [
      {
        title: 'Project Management',
        items: ['JIRA', 'Confluence', 'Azure DevOps', 'Trello'],
      },
      {
        title: 'Collaboration & Design',
        items: [
          'Miro',
          'Notion',
          'SharePoint',
          'Microsoft Teams',
          'Figma',
          'Visio',
          'Draw.io',
          'Postman',
        ],
      },
    ],
  },
]

export const education = [
  {
    degree: 'B.Tech in Computer Engineering',
    school: 'Marwadi University, Rajkot',
    year: '2024',
  },
  {
    degree: 'Diploma in Computer Engineering',
    school: 'Marwadi University, Rajkot',
    year: '2021',
  },
]

export const certifications = [
  { name: 'Foundations of Project Management', issuer: 'Google · Coursera', year: '2024' },
  { name: 'Business Analysis & Process Management', issuer: 'Coursera', year: '2024' },
  { name: 'UX Design Foundations', issuer: 'Google', year: '2024' },
  { name: 'Cybersecurity Foundations', issuer: 'Google', year: '2024' },
  { name: 'AWS Academy Cloud Foundations', issuer: 'Amazon Web Services', year: '2023' },
]

export const languages = [
  { name: 'Gujarati', level: 'Native', width: 100 },
  { name: 'Hindi', level: 'Fluent', width: 88 },
  { name: 'English', level: 'Professional Fluency', width: 92 },
]

export const resumeSpecs = [
  { label: 'Format', value: 'PDF' },
  { label: 'Pages', value: '7' },
  { label: 'Updated', value: '2026' },
  { label: 'Experience', value: '4+ Years' },
]

export const navSections = [
  { id: 'experience', label: 'Experience' },
  { id: 'competencies', label: 'Competencies' },
  { id: 'achievements', label: 'Impact' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]
