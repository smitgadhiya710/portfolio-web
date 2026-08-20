export const profile = {
  name: 'Smit Gadhiya',
  role: 'Full-Stack Developer',
  location: 'Surat, Gujarat',
  email: 'smitgadhiya710@gmail.com',
  phone: '+91 9099776393',
  experience: '1.5+ years',
  summary:
    'Full-stack developer building and shipping production web applications end to end, from React and Next.js interfaces to Node.js and Express backends. Experienced with REST APIs, microservices, event-driven systems, relational and NoSQL databases, and AI-integrated product features.',
  shortIntro:
    'I build production web applications end to end — thoughtful React interfaces, resilient APIs, and the systems between them.',
  github: 'https://github.com/smitgadhiya',
  linkedin: 'https://www.linkedin.com/in/smitgadhiya',
  resume: '/Smit_Gadhiya_Resume.pdf',
} as const;

export type StackIcon =
  | 'react'
  | 'next'
  | 'typescript'
  | 'node'
  | 'postgres'
  | 'mongo'
  | 'redis'
  | 'docker'
  | 'rabbitmq'
  | 'openai';

export const featuredStack: Array<{ name: string; icon: StackIcon }> = [
  { name: 'React', icon: 'react' },
  { name: 'Next.js', icon: 'next' },
  { name: 'TypeScript', icon: 'typescript' },
  { name: 'Node.js', icon: 'node' },
  { name: 'PostgreSQL', icon: 'postgres' },
  { name: 'MongoDB', icon: 'mongo' },
  { name: 'Redis', icon: 'redis' },
  { name: 'Docker', icon: 'docker' },
  { name: 'RabbitMQ', icon: 'rabbitmq' },
  { name: 'OpenAI API', icon: 'openai' },
];

export const skillGroups = [
  {
    label: 'Frontend',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Redux',
      'RTK Query',
      'TanStack Query',
      'Vite',
      'Radix UI',
    ],
  },
  {
    label: 'Backend',
    items: [
      'Node.js',
      'Express',
      'REST APIs',
      'Microservices',
      'Event-driven architecture',
      'WebSockets / SSE',
      'RAG',
    ],
  },
  {
    label: 'Data & search',
    items: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Elasticsearch',
      'Redis',
      'Chroma Vector DB',
    ],
  },
  {
    label: 'Cloud & delivery',
    items: [
      'AWS ECS / EC2',
      'AWS SQS / SNS',
      'Docker',
      'GitHub Actions',
      'Nginx',
      'Cloudflare',
      'N8N',
    ],
  },
] as const;

export const experience = [
  {
    role: 'Full-Stack Developer',
    company: 'Empiric Infotech LLP',
    period: 'Aug 2025 — Present',
    highlight:
      'Building REST services, asynchronous workflows, search, and automation across MongoDB and PostgreSQL-backed products.',
    current: true,
  },
  {
    role: 'Frontend Developer',
    company: 'Bigscal Technologies Pvt Ltd.',
    period: 'Jan 2025 — Jul 2025',
    highlight:
      'Built reusable React and Next.js interfaces, with responsive UI and efficient state and data-fetching patterns.',
    current: false,
  },
] as const;

export type ProjectVisual = 'levels' | 'health' | 'quiz' | 'property';

export const projects: Array<{
  name: string;
  shortName: string;
  category: string;
  description: string;
  tech: string[];
  metric: string;
  metricLabel: string;
  visual: ProjectVisual;
}> = [
  {
    name: 'Levelios',
    shortName: 'LVL',
    category: 'Project Management System',
    description:
      'A full-stack, role-based platform for projects, teams, employee onboarding, resume parsing, and skill progression.',
    tech: ['Next.js', 'Node.js', 'Redis', 'OpenAI API'],
    metric: '3',
    metricLabel: 'scoped roles',
    visual: 'levels',
  },
  {
    name: 'My Ayur',
    shortName: 'AYR',
    category: 'Healthcare Platform',
    description:
      'A microservices backend serving thousands of users, with queue-based notifications, caching, RBAC, and automated deployment.',
    tech: ['Node.js', 'Docker', 'AWS SQS/SNS', 'Redis'],
    metric: '20K+',
    metricLabel: 'notifications / day',
    visual: 'health',
  },
  {
    name: 'Quiz Prep',
    shortName: 'QZP',
    category: 'Exam Practice Platform',
    description:
      'A two-role learning platform with admin-managed question banks and an AI-connected N8N workflow for question generation.',
    tech: ['Next.js', 'Express', 'N8N', 'OpenAI API'],
    metric: '400',
    metricLabel: 'question categories',
    visual: 'quiz',
  },
  {
    name: 'NancyPackes',
    shortName: 'NPK',
    category: 'Building Management System',
    description:
      'A modernized React property-management interface with reusable tables, export tooling, infinite scroll, and role-aware UI.',
    tech: ['React', 'Reusable UI', 'Excel export'],
    metric: '40+',
    metricLabel: 'properties managed',
    visual: 'property',
  },
];

export const impact = [
  { value: '7K+', label: 'users served' },
  { value: '40–50%', label: 'faster API responses' },
  { value: '4', label: 'portfolio case studies' },
] as const;

export const education = {
  school: 'Shree Swami Atmanand Saraswati Institute of Technology',
  degree: 'Bachelor of Engineering — Computer Engineering',
  period: '2021 — 2025',
  score: 'CGPA 8.17 / 10.0',
} as const;
