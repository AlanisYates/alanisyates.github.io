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
  stack: string[];
}

export interface EducationEntry {
  school: string;
  program: string;
  dates: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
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
      'Full-stack and platform engineering in a HIPAA-compliant healthcare environment. Architected branch-isolated containerized developer stacks for parallel human and AI-agent workflows, led production reliability and observability migrations, executed zero-downtime data backfills, and delivered enterprise SAML SSO.',
    stack: ['TypeScript', 'React', 'React Native', 'Node.js', 'GraphQL', 'PostgreSQL', 'Docker', 'Datadog'],
  },
  {
    company: 'IncludeHealth (now LainaHealth)',
    role: 'Front End Engineer',
    dates: 'Oct 2021 — Feb 2023',
    location: 'Remote',
    summary:
      'Built core clinical web features for a regulated digital-health platform with automated Jest and React Testing Library coverage. Co-architected an accessible Storybook component library and served as primary on-call engineer across cross-functional releases.',
    stack: ['TypeScript', 'React', 'GraphQL', 'Three.js', 'Storybook', 'Jest'],
  },
  {
    company: 'Communication Concepts Integration',
    role: 'Full-Stack Developer',
    dates: 'Jun 2020 — Oct 2021',
    location: 'Tampa, FL',
    summary:
      'Architected event-driven Node.js microservices with RabbitMQ to synchronize data between machine learning pipelines and relational/NoSQL databases. Built internal Express API scaffolding libraries that accelerated feature delivery and led automated web-stack testing adoption.',
    stack: ['Node.js', 'RabbitMQ', 'Express', 'React', 'MongoDB', 'SQL'],
  },
  {
    company: 'etech events',
    role: 'Digital Signage Developer',
    dates: 'Jan 2020 — Mar 2020',
    location: 'Orlando, FL',
    summary:
      'Built responsive, real-time web interfaces powering live event digital signage across multi-display venue deployments.',
    stack: ['JavaScript', 'HTML5', 'CSS3'],
  },
];

/**
 * Core stack shown above Education on /experience.
 * As Mission Console v0 -> v3 ships, add Three.js, C++20, CMake, ROS 2, etc. here.
 */
export const CORE_STACK: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Bash'],
  },
  {
    category: 'Frontend & Mobile',
    items: ['React', 'React Native (Expo)', 'GraphQL', 'Three.js', 'Tailwind CSS', 'Storybook', 'WCAG'],
  },
  {
    category: 'Backend & Data',
    items: ['Node.js', 'Express', 'Apollo', 'PostgreSQL', 'Redis', 'MongoDB', 'RabbitMQ', 'SAML 2.0'],
  },
  {
    category: 'Infra, DevEx & AI',
    items: [
      'Docker',
      'Traefik',
      'AWS',
      'CI/CD',
      'Datadog',
      'OpenTelemetry',
      'Sentry',
      'k6',
      'Claude Code',
      'Codex',
      'MCP',
    ],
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
