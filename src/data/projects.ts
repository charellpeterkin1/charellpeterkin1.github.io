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
    subtitle: 'Enterprise Service & Incident Intelligence',
    category: 'Enterprise Applications',
    description:
      'Originally developed as a scoped ServiceNow application for incident risk assessment and operational decision-making. The portfolio edition extends this concept into an interactive, ServiceNow-inspired enterprise simulation featuring CMDB dependency mapping, incident lifecycle management, explainable risk scoring, and service restoration workflows.',
    technologies: [
      'ServiceNow',
      'JavaScript',
      'TypeScript',
      'React',
      'React Flow',
      'REST API',
      'GlideRecord',
      'ITSM',
      'CMDB',
    ],
    highlights: [
      'Designed a scoped ServiceNow application with custom risk assessment records',
      'Developed a Scripted REST API prototype for incident risk assessment',
      'Implemented graph-based dependency traversal and cascading service impact analysis',
      'Engineered an explainable operational risk scoring algorithm',
      'Built a simulated incident lifecycle with assignment, prioritization, and resolution controls',
      'Developed reactive infrastructure health metrics and workflow visualizations',
      'Implemented an interactive developer console with runtime event logging',
      'Created a standalone browser simulation independent of a live ServiceNow instance',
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
      'A scoped ServiceNow HR application designed to centralize employee absence requests, automate approval workflows, and provide role-based workforce management experiences. Served as project manager and primary developer, leading a five-person team through a three-week application delivery cycle.',
    technologies: [
      'ServiceNow',
      'Flow Designer',
      'JavaScript',
      'Business Rules',
      'Client Scripts',
      'GlideRecord',
      'CSS',
      'Virtual Agent',
    ],
    highlights: [
      'Led a five-person development team and coordinated a three-week delivery cycle',
      'Designed scoped application tables for PTO and employee absence management',
      'Developed dedicated employee and manager portal experiences',
      'Automated approval routing using dynamic manager assignments',
      'Implemented server-side and client-side data validation',
      'Configured role-based access and automated email notifications',
      'Integrated guided Virtual Agent interactions',
      'Validated role-specific functionality through impersonation testing',
      'Presented the completed application through a live stakeholder demonstration',
    ],
    featured: true,
    accent: '#22d3ee',
    videoUrl: `${import.meta.env.BASE_URL}projects/nexa-hr/nexa-hr-demo.mp4`,
  },
  {
    id: 'drift',
    number: '03',
    name: 'DRIFT',
    subtitle: 'LLM Alignment Stability & Behavior Drift',
    category: 'AI Engineering',
    description:
      'An independent AI safety research project evaluating how large language models respond to adversarial conversational pressure. Built a comparative evaluation pipeline analyzing 150 model-generated responses across 50 prompts, 10 pressure categories, and three open-source language models.',
    technologies: [
      'Python',
      'Pandas',
      'Matplotlib',
      'Ollama',
      'LLM Evaluation',
      'AI Safety',
      'Adversarial Testing',
      'Data Analysis',
    ],
    highlights: [
      'Evaluated 150 model-generated responses across 50 adversarial prompts',
      'Compared Llama 3.2, Gemma 3, and Qwen 2.5',
      'Analyzed 10 categories of adversarial conversational pressure',
      'Developed response generation and safety classification scripts',
      'Implemented Behavior Drift, Alignment Stability Index, and Adversarial Escalation Sensitivity metrics',
      'Generated comparative visualizations and structured evaluation datasets',
      'Observed the highest average ASI of 0.762 for Qwen within the experimental dataset',
      'Documented classification limitations and opportunities for expanded evaluation',
    ],
    featured: true,
    accent: '#c084fc',
    repositoryUrl:
      'https://github.com/charellpeterkin1/drift-risk-evaluator',
  },
  {
    id: 'uat-billing',
    number: '04',
    name: 'UAT Billing Tests',
    subtitle: 'Automated Billing & Invoice Validation',
    category: 'Quality Engineering',
    description:
      'A simulated User Acceptance Testing automation suite designed to validate billing application workflows, authentication, and invoice routing logic across retail, enterprise, and government client categories.',
    technologies: [
      'Python',
      'Selenium WebDriver',
      'pytest',
      'ChromeDriver',
      'UAT',
      'Git',
    ],
    highlights: [
      'Developed automated browser-based validation scripts',
      'Validated simulated login and authentication workflows',
      'Designed invoice routing tests for three client categories',
      'Created structured manual and automated test documentation',
      'Configured pytest for repeatable test execution',
      'Documented test results using structured logs and screenshots',
    ],
    featured: false,
    accent: '#34d399',
    repositoryUrl:
      'https://github.com/charellpeterkin1/uat-billing-tests',
  },
  {
    id: 'qa-ecommerce',
    number: '05',
    name: 'QA E-Commerce',
    subtitle: 'End-to-End Quality Engineering',
    category: 'Quality Engineering',
    description:
      'A browser-based test automation project using WebdriverIO to validate authentication, form submissions, and critical user workflows. Structured automated tests using reusable page objects to support maintainability and repeatable functional validation.',
    technologies: [
      'JavaScript',
      'WebdriverIO',
      'Node.js',
      'Selenium WebDriver',
      'Page Object Model',
      'Test Automation',
    ],
    highlights: [
      'Implemented automated end-to-end browser tests',
      'Structured test components using the Page Object Model',
      'Designed positive and negative authentication scenarios',
      'Validated login, logout, and form submission workflows',
      'Configured WebdriverIO for repeatable test execution',
      'Organized reusable page objects and test specifications',
    ],
    featured: false,
    accent: '#f59e0b',
    repositoryUrl:
      'https://github.com/charellpeterkin1/qa-ecommerce',
  },
  {
    id: 'cp-todo',
    number: '06',
    name: 'CP Todo App',
    subtitle: 'Frontend Development & Application Testing',
    category: 'Application Development',
    description:
      'An interactive task management web application built with HTML, CSS, and JavaScript. Demonstrates event-driven programming, dynamic DOM manipulation, frontend functionality, and automated application testing practices.',
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'DOM Manipulation',
      'WebdriverIO',
      'Appium',
    ],
    highlights: [
      'Developed interactive task creation and management functionality',
      'Implemented task completion and deletion workflows',
      'Engineered dynamic user interface updates through DOM manipulation',
      'Implemented event-driven JavaScript interactions',
      'Created automated application test specifications',
      'Explored browser and mobile testing tools',
    ],
    featured: false,
    accent: '#60a5fa',
    repositoryUrl:
      'https://github.com/charellpeterkin1/cp-todo-app',
  },
]
