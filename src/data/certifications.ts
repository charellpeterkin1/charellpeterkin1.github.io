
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
  credentialUrl?: string
  badgeUrl?: string
}

export const certifications: Certification[] = [
  {
    id: 'servicenow-csa',
    name: 'Certified System Administrator',
    abbreviation: 'CSA',
    issuer: 'ServiceNow',
    category: 'professional',
    status: 'earned',
    earnedDate: '2026',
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
