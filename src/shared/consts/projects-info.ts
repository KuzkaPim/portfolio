type TypeLink = 'website' | 'code';

export interface ProjectInfo {
  id: string;
  technologies: string[];
  link?: string;
  typeLink?: TypeLink;
}

export const PROJECTS_INFO: ProjectInfo[] = [
  {
    id: 'jvMoebel',
    technologies: [
      'TypeScript',
      'React',
      'Next.js',
      'next-intl',
      'Tailwind CSS',
      'Shopware 6',
      'PHP',
      'Symfony',
      'Playwright',
      'PHPUnit',
    ],
    link: 'https://jvmoebel.de',
    typeLink: 'website',
  },
  {
    id: 'automatonSoft',
    technologies: [
      'JavaScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'Python',
      'Django',
      'SQLite',
      'Docker',
      'GitHub Actions',
    ],
    link: 'https://automatonsoft.com',
    typeLink: 'website',
  },
  {
    id: 'hubnity',
    technologies: [
      'TypeScript',
      'React',
      'Next.js',
      'TanStack Query',
      'TanStack Virtual',
      'Zustand',
      'next-intl',
      'React Hook Form',
      'Zod',
      'Recharts',
      'Radix UI',
      'Tailwind CSS',
      'Vitest',
    ],
    link: 'https://hubnity.com',
    typeLink: 'website',
  },
  {
    id: 'inviteKz',
    technologies: [
      'TypeScript',
      'React',
      'Next.js',
      'Zustand',
      'Tailwind CSS',
      'NestJS',
      'PostgreSQL',
      'TypeORM',
      'Docker',
      'Nx',
      'GitLab CI',
    ],
  },
  {
    id: 'portfolio',
    technologies: [
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'next-intl',
      'Framer Motion',
    ],
    link: 'https://github.com/KuzkaPim/portfolio',
    typeLink: 'code',
  },
];
