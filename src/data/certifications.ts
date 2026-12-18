
export type CertificationStatus =
  | 'earned'
  | 'in-progress'
  | 'scheduled'
  | 'planned'

export type CertificationCategory =
  | 'professional'
  | 'micro-certification'

export interface Certification {
  id: string
  name: string
  abbreviation?: string
  issuer: string
  category: CertificationCategory
  status: CertificationStatus
  description: string
  competencies: string[]
  accent: string
  earnedDate?: string
  examDate?: string
  credentialId?: string
  certificateUrl?: string
  credentialUrl?: string
  badgeUrl?: string
}

export const certifications: Certification[] = [
  {
    id: 'servicenow-csa',
    certificateUrl: `${import.meta.env.BASE_URL}certifications/servicenow-csa.pdf`,
    name: 'Certified System Administrator',
    abbreviation: 'CSA',
    issuer: 'ServiceNow',
    category: 'professional',
    status: 'earned',
    earnedDate: 'November 2026',
    description:
      'Professional certification demonstrating foundational knowledge of ServiceNow platform administration, configuration, data management, and workflow automation.',
    competencies: [
      'Platform Administration',
      'Data Management',
      'Service Catalog',
      'Workflow Automation',
      'Access Management',
      'Platform Configuration',
    ],
    accent: '#4ade80',
  },
  {
    id: 'servicenow-cad',
    name: 'Certified Application Developer',
    abbreviation: 'CAD',
    issuer: 'ServiceNow',
    category: 'professional',
    status: 'in-progress',
    description:
      'Currently preparing for certification in ServiceNow application development, with a focus on scoped applications, scripting, application security, and enterprise integrations.',
    competencies: [
      'Scoped Applications',
      'Server-Side Scripting',
      'Client-Side Scripting',
      'Application Security',
      'REST Integrations',
      'Application Development',
    ],
    accent: '#fbbf24',
  },
  
  {
    id: 'servicenow-agentic-ai-executive',
    certificateUrl: `${import.meta.env.BASE_URL}certifications/servicenow-agentic-ai.pdf`,
    name: 'Agentic AI Executive',
    issuer: 'ServiceNow',
    category: 'micro-certification',
    status: 'earned',
    earnedDate: 'September 9, 2026',
    description:
      'ServiceNow micro-certification focused on agentic AI and its role in enterprise transformation.',
    competencies: [
      'Agentic AI',
      'Enterprise AI',
      'AI Strategy',
    ],
    accent: '#c084fc',
  },
  {
    id: 'servicenow-flows',
    certificateUrl: `${import.meta.env.BASE_URL}certifications/servicenow-flows.pdf`,
    name: 'Flows',
    issuer: 'ServiceNow',
    category: 'micro-certification',
    status: 'earned',
    earnedDate: 'September 2, 2026',
    description:
      'ServiceNow micro-certification focused on flow-based automation and workflow development.',
    competencies: [
      'Flow Designer',
      'Workflow Automation',
      'Process Automation',
    ],
    accent: '#22d3ee',
  },
  {
    id: 'servicenow-welcome',
    certificateUrl: `${import.meta.env.BASE_URL}certifications/servicenow-welcome.pdf`,
    name: 'Welcome to ServiceNow',
    issuer: 'ServiceNow',
    category: 'micro-certification',
    status: 'earned',
    earnedDate: 'July 7, 2026',
    description:
      'ServiceNow micro-certification covering foundational platform concepts and capabilities.',
    competencies: [
      'Platform Fundamentals',
      'ServiceNow Navigation',
      'Platform Capabilities',
    ],
    accent: '#60a5fa',
  },
]

export const certificationStatusLabels: Record<
  CertificationStatus,
  string
> = {
  earned: 'Earned',
  'in-progress': 'In Progress',
  scheduled: 'Exam Scheduled',
  planned: 'Planned',
}
