
export type ExperienceCategory =
  | 'professional'
  | 'project'
  | 'education'

export interface Experience {
  id: string
  organization: string
  role: string
  category: ExperienceCategory
  period: string
  description: string
  highlights: string[]
  technologies: string[]
  accent: string
  organizationUrl?: string
}

export const experience: Experience[] = [
  {
    id: 'servicenow-riseup',
    organization: 'ServiceNow RiseUp',
    role: 'Enterprise Application Development',
    category: 'education',
    period: '2026',
    description:
      'Hands-on enterprise platform development and administration, focused on building scalable applications and automating business processes within the ServiceNow ecosystem.',
    highlights: [
      'Earned the ServiceNow Certified System Administrator certification.',
      'Completed three specialized ServiceNow micro-certifications.',
      'Developed custom scoped applications and automated business workflows.',
      'Implemented client-side and server-side scripting.',
      'Worked with platform configuration, data management, and application integrations.',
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
    id: 'nexa-hr',
    organization: 'NEXA HR',
    role: 'Project Manager & Application Developer',
    category: 'project',
    period: 'October 2026',
    description:
      'Led project coordination and contributed to the development of an enterprise workforce management application designed to streamline employee leave requests and managerial approvals.',
    highlights: [
      'Coordinated project development and technical implementation.',
      'Designed PTO and absence management functionality.',
      'Implemented automated approval workflows and email notifications.',
      'Developed client-side and server-side data validation.',
      'Configured role-based employee and manager experiences.',
      'Performed functional testing through user impersonation.',
    ],
    technologies: [
      'ServiceNow',
      'JavaScript',
      'Flow Designer',
      'Business Rules',
      'Client Scripts',
      'CSS',
    ],
    accent: '#22d3ee',
  },
  {
    id: 'pulse',
    organization: 'PULSE',
    role: 'Application Developer',
    category: 'project',
    period: 'November 2026',
    description:
      'Designed and developed an incident risk intelligence application integrating enterprise platform capabilities with a custom interactive user interface.',
    highlights: [
      'Developed a custom scoped ServiceNow application.',
      'Designed an incident risk assessment data model.',
      'Implemented a Scripted REST API.',
      'Developed a React-based incident management interface.',
      'Implemented record creation, retrieval, updates, and deletion.',
    ],
    technologies: [
      'ServiceNow',
      'JavaScript',
      'React',
      'REST APIs',
      'GlideRecord',
      'CSS',
    ],
    accent: '#c084fc',
  },
  {
    id: 'ibm-ai',
    organization: 'IBM AI Skills Accelerator',
    role: 'Artificial Intelligence Professional Development',
    category: 'education',
    period: '2026',
    description:
      'Technical professional development focused on artificial intelligence, emerging technologies, and the responsible application of AI.',
    highlights: [
      'Participated in a ten-week AI skills development program.',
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
      'Expanded application development capabilities.',
      'Applied programming concepts through hands-on technical exercises.',
      'Strengthened software development and problem-solving skills.',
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
    role: 'Software Engineering Fellowship',
    category: 'education',
    period: 'December 2022 – December 2023',
    description:
      'Software engineering fellowship focused on full-stack application development, technical problem-solving, and collaborative software development.',
    highlights: [
      'Developed full-stack application development skills.',
      'Built applications using modern JavaScript technologies.',
      'Applied version control and collaborative development practices.',
      'Strengthened debugging and technical problem-solving capabilities.',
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
]

export const experienceCategoryLabels: Record<
  ExperienceCategory,
  string
> = {
  professional: 'Professional Experience',
  project: 'Engineering Project',
  education: 'Technical Education',
}
