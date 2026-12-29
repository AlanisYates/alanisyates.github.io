export interface RoleStep {
  title: string;
  dates: string;
  current?: boolean;
}

export interface RoleEntry {
  company: string;
  role?: string;
  progression?: RoleStep[];
  dates: string;
  location: string;
  summary: string;
}

export interface EducationEntry {
  school: string;
  program: string;
  dates: string;
}

export const EXPERIENCE: RoleEntry[] = [
  {
    company: 'Mantra Health',
    dates: 'Feb 2023 — Present',
    location: 'Remote',
    progression: [
      { title: 'Software Engineer II', dates: 'Aug 2024 — Present', current: true },
      { title: 'Software Engineer', dates: 'Feb 2023 — Aug 2024' },
    ],
    summary:
      'Full-stack and platform engineering in HIPAA-compliant healthcare across TypeScript, React, React Native, Node/GraphQL, and PostgreSQL—spanning branch-isolated containerized developer stacks, AI-driven engineering workflows, production observability, zero-downtime data migrations, and enterprise SAML SSO.',
  },
  {
    company: 'IncludeHealth, Inc.',
    role: 'Front End Engineer',
    dates: 'Oct 2021 — Feb 2023',
    location: 'Columbus, OH',
    summary:
      'Built customer-facing clinical web applications in TypeScript, React, and GraphQL; co-authored an accessible Storybook component system and served as primary on-call engineer across cross-functional deployments.',
  },
  {
    company: 'Communication Concepts Integration',
    role: 'Full-Stack Developer',
    dates: 'Jun 2020 — Oct 2021',
    location: 'Tampa, FL',
    summary:
      'Architected Node.js microservices with RabbitMQ bridging machine learning pipelines and relational/NoSQL stores, standardized internal Express REST APIs, and led automated web-stack testing adoption.',
  },
  {
    company: 'etech events',
    role: 'Digital Signage Developer',
    dates: 'Jan 2020 — Mar 2020',
    location: 'Orlando, FL',
    summary:
      'Developed responsive web-based digital signage interfaces for live event displays.',
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    school: 'West Virginia University',
    program: 'Chemical Engineering (B.S. Program, Senior Standing)',
    dates: '2014 — 2019',
  },
  {
    school: 'Florida State College at Jacksonville',
    program: 'Associate of Arts',
    dates: '2014',
  },
];
