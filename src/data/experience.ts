
export type ExperienceCategory =
  | 'professional'
  | 'project'
  | 'education'

export interface ExperienceMetric {
  value: string
  label: string
}

export interface Experience {
  id: string
  organization: string
  role: string
  category: ExperienceCategory
  period: string
  location?: string
  description: string
  highlights: string[]
  technologies: string[]
  accent: string
  featured?: boolean
  metrics?: ExperienceMetric[]
  brands?: string[]
  organizationUrl?: string
}

export const experience: Experience[] = [
  {
    id: 'g3ms',
    organization: 'G3MS',
    role: 'QA Analyst & Administrative Support',
    category: 'professional',
    period: 'January 2024 – March 2026',
    location: 'Brooklyn, NY',
    featured: true,
    description:
      'Supported application reliability, database integrity, and operational efficiency through functional testing, REST API validation, database relationship maintenance, and cross-functional defect resolution.',
    metrics: [
      {
        value: '20+',
        label: 'Recurring workflows validated',
      },
      {
        value: 'MongoDB',
        label: 'Database relationship management',
      },
    ],
    highlights: [
      'Validated application outputs and data accuracy across more than 20 recurring workflows, identifying inconsistencies and supporting corrective actions.',
      'Maintained MongoDB document relationships by identifying and correcting inconsistent record associations and validating stored question records.',
      'Managed database access permissions to support authorized access and maintain data integrity.',
      'Tested REST API requests and responses using Postman to identify functional errors and support application troubleshooting.',
      'Triaged software defects and operational issues using Jira, documented findings, and collaborated with cross-functional teams to support resolution.',
      'Developed technical documentation and standard operating procedures to support consistent workflows and knowledge sharing.',
    ],
    technologies: [
      'MongoDB',
      'REST APIs',
      'Postman',
      'Jira',
      'Quality Assurance',
      'Data Integrity',
      'Access Management',
      'Defect Triage',
      'Technical Documentation',
    ],
    accent: '#c4b5fd',
  },
  {
    id: 'particle3',
    organization: 'Particle3',
    role: 'Content Coordinator & QA Support',
    category: 'professional',
    period: 'May 2023 – December 2023',
    location: 'Remote',
    description:
      'Supported commercial digital production through visual asset creation, structured data management, workflow coordination, and deliverable tracking across multiple consumer brand projects.',
    metrics: [
      {
        value: '100+',
        label: 'Products supported',
      },
    ],
    brands: [
      'LEGO',
      'Frida Mom',
      'Lansinoh',
    ],
    highlights: [
      'Produced looping digital visual assets for commercial advertising projects featuring established consumer brands.',
      'Managed production assignments involving more than 100 products, organizing asset requirements and monitoring deliverables.',
      'Maintained structured Airtable records to track production stages, completed assets, and outstanding assignments.',
      'Supported accurate production tracking across multiple concurrent advertising projects.',
    ],
    technologies: [
      'Airtable',
      'Digital Production',
      'Workflow Management',
      'Data Accuracy',
      'Quality Assurance',
      'Deliverable Tracking',
    ],
    accent: '#22d3ee',
  },
  {
    id: 'fema',
    organization: 'FEMA',
    role: 'Administrative Assistant, Disaster Response',
    category: 'professional',
    period: 'October 2022 – May 2023',
    location: 'Brooklyn, NY',
    description:
      'Supported disaster response operations through confidential information processing, documentation management, applicant assistance, and interdepartmental coordination.',
    highlights: [
      'Processed high-volume confidential applicant records with attention to accuracy, privacy, and documentation requirements.',
      'Explained assistance requirements, processes, and next steps to applicants.',
      'Coordinated applicant questions across internal departments to support consistent service delivery.',
    ],
    technologies: [
      'Data Privacy',
      'Records Management',
      'Documentation',
      'Process Compliance',
      'Operational Support',
    ],
    accent: '#4ade80',
  },
  {
    id: 'servicenow-riseup',
    organization: 'RiseUp with ServiceNow',
    role: 'Application Development & Administration',
    category: 'education',
    period: 'July 2026 – November 2026',
    description:
      'Hands-on enterprise application development, platform administration, workflow automation, and ServiceNow scripting.',
    highlights: [
      'Earned the ServiceNow Certified System Administrator certification.',
      'Completed three ServiceNow micro-certifications.',
      'Developed custom scoped applications and automated business workflows.',
      'Implemented client-side and server-side scripting.',
    ],
    technologies: [
      'ServiceNow',
      'JavaScript',
      'GlideRecord',
      'Flow Designer',
      'REST APIs',
      'ITSM',
    ],
    accent: '#8b5cf6',
  },
  {
    id: 'ibm-ai',
    organization: 'IBM AI Skills Accelerator',
    role: 'Artificial Intelligence Professional Development',
    category: 'education',
    period: '2026',
    description:
      'Ten-week technical development program focused on artificial intelligence, emerging technologies, and responsible AI.',
    highlights: [
      'Explored artificial intelligence concepts and applications.',
      'Expanded knowledge of responsible AI and emerging technologies.',
    ],
    technologies: [
      'Artificial Intelligence',
      'Responsible AI',
      'AI Fundamentals',
    ],
    accent: '#60a5fa',
  },
  {
    id: 'npower',
    organization: 'NPower',
    role: 'Application Development',
    category: 'education',
    period: 'October 2025 – February 2026',
    description:
      'Technical training focused on application development, programming fundamentals, and software engineering practices.',
    highlights: [
      'Applied programming concepts through hands-on technical exercises.',
      'Strengthened application development and problem-solving skills.',
    ],
    technologies: [
      'Application Development',
      'Programming',
      'Software Engineering',
      'Git',
    ],
    accent: '#34d399',
  },
  {
    id: 'pursuit',
    organization: 'Pursuit',
    role: 'Full-Stack Software Engineering Fellowship',
    category: 'education',
    period: 'December 2022 – December 2023',
    description:
      'Software engineering fellowship focused on full-stack application development, collaborative engineering, and technical problem-solving.',
    highlights: [
      'Built applications using modern JavaScript technologies.',
      'Applied version control and collaborative development practices.',
      'Strengthened debugging and full-stack development capabilities.',
    ],
    technologies: [
      'JavaScript',
      'React',
      'Node.js',
      'HTML',
      'CSS',
      'Git',
      'GitHub',
    ],
    accent: '#fbbf24',
  },
  {
    id: 'kingsborough',
    organization: 'Kingsborough Community College',
    role: 'Computer Science Coursework',
    category: 'education',
    period: 'College Coursework',
    description:
      'Academic coursework in computer science supporting foundational technical knowledge.',
    highlights: [],
    technologies: [
      'Computer Science',
    ],
    accent: '#94a3b8',
  },
]

export const experienceCategoryLabels: Record<
  ExperienceCategory,
  string
> = {
  professional: 'Professional Experience',
  project: 'Engineering Project',
  education: 'Technical Education',
}
