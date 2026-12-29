/**
 * Site-wide configuration.
 * Flip SHOW_PROJECTS to `true` once Mission Console v0 is published and added to `src/data/projects.ts`.
 */
export const SITE = {
  name: 'Alanis Yates',
  role: 'Software Engineer',
  blurbLine1:
    'Full-stack and platform engineer building production web systems, containerized developer platforms, and AI-driven engineering workflows.',
  blurbLine2:
    'Focused on reliability, observability, and data integrity in high-compliance environments.',
  githubUrl: 'https://github.com/AlanisYates',
  linkedinUrl: 'https://www.linkedin.com/in/alanis-yates/',
  email: 'yatesalanis@gmail.com',
  SHOW_PROJECTS: false,
} as const;
