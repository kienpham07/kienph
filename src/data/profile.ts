export type ProjectCategory = 'Backend' | 'Cloud / DevOps' | 'Automation' | 'Systems';

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  year: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  visualVariant: 'api' | 'infra' | 'pipeline' | 'telemetry';
  accent: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

/**
 * Single source of truth for all personal portfolio content.
 * Edit this file to customize your bio, projects, skills, and links.
 */
export const PROFILE = {
  brandShort: 'KP',
  brandWordmark: 'kien.dev',
  firstName: 'Kien',
  fullName: 'Kien Pham',
  roleInProgress: 'Software Development',
  currentFocus: 'DevOps Engineer',
  location: 'Tampa, Florida',
  email: 'kienph.work@gmail.com',
  availability: 'Open to software engineering roles & collaborations',
  greetings: [
    'Hello!',
    'Hola!',
    '你好!',
    'こんにちは!',
    'नमस्ते!',
    'Xin chào!',
  ],
  bio: [
    "I'm a software developer focused on building fast, thoughtful web applications and practical AI tools. I care just as much about the architecture beneath the surface as the interaction details a person actually feels.",
    'From shipping full-stack products with TypeScript and Python to experimenting with retrieval-augmented systems and developer automation, I enjoy turning messy real-world problems into calm, reliable software.',
  ],
  socials: [
    { label: 'LinkedIn', handle: 'in/kienpham', href: 'https://www.linkedin.com/in/kienph/' },
    { label: 'GitHub', handle: '@kienpham', href: 'https://github.com/kienpham07' },
    { label: 'Email', handle: 'kienph.work@gmail.com', href: 'mailto:kienph.work@gmail.com' },
  ],
  marqueeRows: [
    '<Java> <Golang> <Python> <Bash> <SQL> <Terraform> <Docker> <Ansible>',
    '[Database] [DevOps] [Site Reliability] [AWS Cloud] [Linux]',
  ],
  quoteParts: [
    '"If I have the belief that I can do it, ',
    'I shall surely acquire the capacity to do it ',
    'even if I may not have it at the beginning."',
  ],
  quoteAttribution: '— Mahatma Gandhi',
  skillGroups: [
    {
      category: 'Languages',
      items: ['Golang', 'Java', 'Python', 'Bash', 'SQL', 'JavaScript', 'C'],
    },
    {
      category: 'Frameworks & Databases',
      items: ['Go Gin HTTP', 'Go JWT', 'Java Swing', 'PostgreSQL', 'DynamoDB', 'Redis'],
    },
    {
      category: 'DevOps & Cloud',
      items: [
        'Docker',
        'Git',
        'CI/CD',
        'Linux',
        'AWS (RDS, EC2, S3, Lambda)',
        'Terraform',
        'GitHub Actions',
        'Ansible',
        'Grafana',
        'Prometheus',
        'Postman',
      ],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      slug: 'project-one',
      title: 'Project One',
      category: 'Backend',
      year: '2026',
      tagline: 'Replace with a short one-line summary of your backend or API project.',
      description:
        'Placeholder entry. Update src/data/profile.ts with the problem you solved, architecture decisions, and key outcomes.',
      highlights: [
        'Add a key feature or engineering highlight',
        'Add a measurable result or performance detail',
        'Add how you tested, deployed, or monitored it',
      ],
      tech: ['Golang', 'PostgreSQL', 'Redis', 'Docker'],
      githubUrl: 'https://github.com/kienpham07',
      visualVariant: 'api',
      accent: '#00ff99',
    },
    {
      slug: 'project-two',
      title: 'Project Two',
      category: 'Cloud / DevOps',
      year: '2026',
      tagline: 'Replace with a short one-line summary of your cloud or infrastructure project.',
      description:
        'Placeholder entry. Update src/data/profile.ts with your AWS architecture, Infrastructure as Code modules, and deployment setup.',
      highlights: [
        'Add your infrastructure or provisioning highlight',
        'Add security, networking, or scaling details',
        'Add cost or reliability improvements',
      ],
      tech: ['Terraform', 'AWS', 'Docker', 'Linux'],
      githubUrl: 'https://github.com/kienpham07',
      visualVariant: 'infra',
      accent: '#38BDF8',
    },
    {
      slug: 'project-three',
      title: 'Project Three',
      category: 'Automation',
      year: '2025',
      tagline: 'Replace with a short one-line summary of your CI/CD or automation project.',
      description:
        'Placeholder entry. Update src/data/profile.ts with how you automated builds, tests, releases, or server configuration.',
      highlights: [
        'Add workflow or pipeline trigger details',
        'Add configuration management or scripting highlights',
        'Add time saved or manual steps eliminated',
      ],
      tech: ['GitHub Actions', 'Ansible', 'Bash', 'Python'],
      githubUrl: 'https://github.com/kienpham07',
      visualVariant: 'pipeline',
      accent: '#00ff99',
    },
    {
      slug: 'project-four',
      title: 'Project Four',
      category: 'Systems',
      year: '2025',
      tagline: 'Replace with a short one-line summary of your monitoring or observability project.',
      description:
        'Placeholder entry. Update src/data/profile.ts with metrics collected, dashboards built, and alerting setup.',
      highlights: [
        'Add metrics, logs, or tracing integration details',
        'Add dashboard or alerting highlights',
        'Add reliability or incident-response impact',
      ],
      tech: ['Prometheus', 'Grafana', 'Docker', 'Linux'],
      githubUrl: 'https://github.com/kienpham07',
      visualVariant: 'telemetry',
      accent: '#FF5F56',
    },
  ] satisfies ProjectItem[],
};
