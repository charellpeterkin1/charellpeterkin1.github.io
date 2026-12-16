
export type ProjectCategory =
  | 'Enterprise Applications'
  | 'AI Engineering'
  | 'Quality Engineering'
  | 'Application Development'

export interface Project {
  id: string
  number: string
  name: string
  subtitle: string
  category: ProjectCategory
  description: string
  technologies: string[]
  highlights: string[]
  featured: boolean
  accent: string
  repositoryUrl?: string
  demoUrl?: string
  demoLabel?: string
  imageUrl?: string
  videoUrl?: string
}

export const projects: Project[] = [
  {
    id: 'pulse',
    number: '01',
    name: 'PULSE',
    subtitle: 'Incident Risk Intelligence Platform',
    category: 'Enterprise Applications',
    description:
      'A ServiceNow application designed to assess incident risk, support operational decision-making, and provide an intuitive interface for managing risk assessments.',
    technologies: [
      'ServiceNow',
      'JavaScript',
      'React',
      'REST API',
      'GlideRecord',
    ],
    highlights: [
      'Custom scoped application architecture',
      'Incident risk scoring and assessment logic',
      'Scripted REST API integration',
      'Interactive incident management interface',
      'Record creation, modification, and deletion',
    ],
    featured: true,
    accent: '#8b5cf6',
    demoUrl: '#engineering-lab',
    demoLabel: 'Launch Interactive Demo',
  },
  {
    id: 'nexa-hr',
    number: '02',
    name: 'NEXA HR',
    subtitle: 'Enterprise Workforce Management',
    category: 'Enterprise Applications',
    description:
      'An enterprise HR application that streamlines employee absence requests, approval workflows, and workforce management through centralized automation.',
    technologies: [
      'ServiceNow',
      'Flow Designer',
      'JavaScript',
      'Business Rules',
      'CSS',
    ],
    highlights: [
      'Project management and application development',
      'Automated PTO and absence approval workflows',
      'Server-side and client-side validation',
      'Role-based employee and manager experiences',
      'Dynamic manager assignment and notifications',
    ],
    featured: true,
    accent: '#22d3ee',
    videoUrl: `${import.meta.env.BASE_URL}projects/nexa-hr/nexa-hr-demo.mp4`,
  },
  {
    id: 'drift',
    number: '03',
    name: 'DRIFT',
    subtitle: 'AI Safety and Risk Evaluation',
    category: 'AI Engineering',
    description:
      'An AI safety project exploring structured risk evaluation and the assessment of potential risks associated with AI systems.',
    technologies: [
      'AI Safety',
      'Risk Evaluation',
      'AI Engineering',
    ],
    highlights: [
      'AI risk evaluation',
      'Structured assessment methodology',
      'Responsible AI development',
    ],
    featured: true,
    accent: '#c084fc',
    repositoryUrl: 'https://github.com/charellpeterkin1/drift-risk-evaluator',
  },
  {
    id: 'uat-billing',
    number: '04',
    name: 'UAT Billing Tests',
    subtitle: 'Automated Billing Validation',
    category: 'Quality Engineering',
    description:
      'An automated testing project focused on validating billing workflows and supporting reliable application functionality.',
    technologies: [
      'Python',
      'Selenium',
      'pytest',
    ],
    highlights: [
      'Automated browser testing',
      'Billing workflow validation',
      'Repeatable test execution',
    ],
    featured: false,
    accent: '#34d399',
    repositoryUrl: 'https://github.com/charellpeterkin1/uat-billing-tests',
  },
  {
    id: 'qa-ecommerce',
    number: '05',
    name: 'QA E-Commerce',
    subtitle: 'End-to-End Test Automation',
    category: 'Quality Engineering',
    description:
      'An end-to-end testing project designed to validate e-commerce application functionality and critical user journeys.',
    technologies: [
      'WebdriverIO',
      'JavaScript',
      'Test Automation',
    ],
    highlights: [
      'End-to-end test automation',
      'User journey validation',
      'Browser-based functional testing',
    ],
    featured: false,
    accent: '#f59e0b',
    repositoryUrl: 'https://github.com/charellpeterkin1/qa-ecommerce',
  },
  {
    id: 'cp-todo',
    number: '06',
    name: 'CP Todo App',
    subtitle: 'Application Development and Mobile Testing',
    category: 'Application Development',
    description:
      'A task management application demonstrating application development and automated mobile testing practices.',
    technologies: [
      'JavaScript',
      'Appium',
      'Mobile Testing',
    ],
    highlights: [
      'Task management functionality',
      'Automated mobile testing',
      'Application functionality validation',
    ],
    featured: false,
    accent: '#60a5fa',
    repositoryUrl: 'https://github.com/charellpeterkin1/cp-todo-app',
  },
]
