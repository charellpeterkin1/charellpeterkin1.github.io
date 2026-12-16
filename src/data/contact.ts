
export type ContactMethodType =
  | 'email'
  | 'linkedin'
  | 'github'
  | 'resume'

export interface ContactMethod {
  id: ContactMethodType
  label: string
  description: string
  href: string
  external: boolean
  accent: string
}

export interface ContactProfile {
  name: string
  initials: string
  location: string
  workPreference: string
  specialization: string
  available: boolean
  availabilityLabel: string
  introduction: string
}

export const contactProfile: ContactProfile = {
  name: 'Charell Peterkin',
  initials: 'CP',
  location: 'New York City, USA',
  workPreference: 'Remote / NYC Hybrid',
  specialization: 'ServiceNow & Software Engineering',
  available: true,
  availabilityLabel: 'Available for opportunities',
  introduction:
    'Open to opportunities in enterprise technology, ServiceNow development, software engineering, and innovative technical solutions. I welcome conversations about building meaningful applications, solving complex problems, and collaborating with forward-thinking teams.',
}

export const resumeFilename = 'Charell-Peterkin-Resume.pdf'

export const resumeUrl =
  `${import.meta.env.BASE_URL}resume/${resumeFilename}`

export const contactMethods: ContactMethod[] = [
  {
    id: 'email',
    label: 'Email',
    description: 'Start a conversation',
    href: 'mailto:Charell.Peterkin@yahoo.com',
    external: false,
    accent: '#8b5cf6',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    description: 'Connect professionally',
    href: 'https://www.linkedin.com/in/charellpeterkin',
    external: true,
    accent: '#60a5fa',
  },
  {
    id: 'github',
    label: 'GitHub',
    description: 'Explore my repositories',
    href: 'https://github.com/charellpeterkin1',
    external: true,
    accent: '#c084fc',
  },
  {
    id: 'resume',
    label: 'Download Resume',
    description: 'Download my professional resume (PDF)',
    href: resumeUrl,
    external: false,
    accent: '#22d3ee',
  },
]
