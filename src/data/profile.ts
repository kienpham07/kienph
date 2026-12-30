export type ProjectCategory = 'Web Dev' | 'AI / ML' | 'Automation' | 'Systems';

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
  visualVariant: 'pantry' | 'books' | 'pdf' | 'rag' | 'telemetry' | 'design';
  accent: string;
}

export interface TimelineEntry {
  title: string;
  subtitle: string;
  items: { icon: string; text: string }[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

/**
 * Single source of truth for all personal portfolio content.
 * Edit this file to customize names, bio, timeline, projects, and links.
 */
export const PROFILE = {
  brandShort: 'KP',
  brandWordmark: 'kien.dev',
  firstName: 'Kien',
  fullName: 'Kien Pham',
  roleInProgress: 'Software Development',
  currentFocus: 'Full-Stack Web Developer',
  location: 'Melbourne, Australia',
  email: 'hello@kienpham.dev',
  motto: 'CODE.EAT.SLEEP.REPEAT',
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
  timeline: [
    {
      title: '2025 - Present',
      subtitle: 'Building production web apps & exploring applied AI',
      items: [
        { icon: '💼', text: 'Software Developer Intern shipping customer-facing full-stack features' },
        { icon: '🧠', text: 'Designing retrieval-augmented workflows and evaluation harnesses' },
        { icon: '🎓', text: 'Completing Bachelor of Science in Computing & Software Systems' },
      ],
    },
    {
      title: '2023 - 2024',
      subtitle: 'Went deep into computer science fundamentals & systems',
      items: [
        { icon: '🧮', text: 'Sharpened data structures, algorithms, and complexity analysis' },
        { icon: '🔐', text: 'Explored data privacy, noise injection, and machine learning pipelines' },
        { icon: '🤝', text: 'Collaborated in agile student teams to ship real nonprofit web tools' },
      ],
    },
    {
      title: '2022',
      subtitle: 'Started writing code and never looked back',
      items: [
        { icon: '👨🏻‍💻', text: 'Wrote my first programs in Python and C from scratch' },
        { icon: '🚀', text: 'Built small automation scripts to eliminate repetitive coursework tasks' },
        { icon: '☕', text: 'Discovered a strong preference for clean interfaces and sharp coffee' },
      ],
    },
  ] satisfies TimelineEntry[],
  skillGroups: [
    {
      category: 'Languages',
      items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'C', 'SQL', 'HTML / CSS'],
    },
    {
      category: 'Web & Frameworks',
      items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'REST APIs'],
    },
    {
      category: 'Data & AI / ML',
      items: ['PostgreSQL', 'scikit-learn', 'pandas', 'RAG Pipelines', 'Vector Search', 'Matplotlib'],
    },
    {
      category: 'Tooling & Practices',
      items: ['Git', 'Docker', 'Linux', 'Figma', 'CI/CD', 'Testing', 'Accessibility'],
    },
  ] satisfies SkillGroup[],
  education: [
    {
      period: '2022 — 2025',
      title: 'B.Sc. in Computing & Software Systems',
      org: 'University of Technology',
      detail: 'Focus on Software Engineering, Algorithms, Machine Learning, and Database Systems.',
    },
    {
      period: '2025',
      title: 'Software Developer Intern',
      org: 'Acme Digital Studio',
      detail: 'Built responsive dashboards, refactored API endpoints, and automated QA smoke tests.',
    },
  ],
  projects: [
    {
      slug: 'medical-pantry',
      title: 'Medical Pantry',
      category: 'Web Dev',
      year: '2025',
      tagline: 'Inventory & donation routing platform for surplus medical supplies.',
      description:
        'A full-stack web platform helping volunteer coordinators track incoming medical donations, categorize sterile stock levels, and match supplies with partner clinics without spreadsheet bottlenecks.',
      highlights: [
        'Role-based dashboards for warehouse volunteers and clinic partners',
        'Real-time search, expiry alerts, and low-stock filtering',
        'Accessible responsive interface tested on tablets and mobile devices',
      ],
      tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      visualVariant: 'pantry',
      accent: '#00ff99',
    },
    {
      slug: 'book-popularity-prediction',
      title: 'Book Popularity Prediction',
      category: 'AI / ML',
      year: '2024',
      tagline: 'Machine learning pipeline predicting reader demand from metadata & reviews.',
      description:
        'End-to-end exploratory analysis and supervised learning model trained on thousands of catalog records to predict bestseller likelihood and surface key factors driving long-tail reader engagement.',
      highlights: [
        'Feature engineering across genre embeddings, author history, and review velocity',
        'Compared logistic regression, random forests, and gradient boosting via cross-validation',
        'Interactive diagnostic charts visualizing precision-recall trade-offs',
      ],
      tech: ['Python', 'pandas', 'scikit-learn', 'Jupyter', 'Matplotlib'],
      githubUrl: 'https://github.com',
      visualVariant: 'books',
      accent: '#FFBD2E',
    },
    {
      slug: 'hmu-2pdf',
      title: 'DocuFlow 2PDF',
      category: 'Automation',
      year: '2024',
      tagline: 'CLI and desktop automation converting messy course decks into clean PDFs.',
      description:
        'A lightweight automation utility built to batch-convert lecture slides, markdown notes, and mixed document bundles into consistently formatted, bookmarked PDFs in seconds.',
      highlights: [
        'Parallel batch queue processing dozens of files with progress indicators',
        'Automatic table-of-contents generation and page margin normalization',
        'Zero-config CLI presets for study notes, reports, and archival exports',
      ],
      tech: ['Python', 'Playwright', 'Typer', 'FFmpeg', 'Shell'],
      githubUrl: 'https://github.com',
      visualVariant: 'pdf',
      accent: '#27C93F',
    },
    {
      slug: 'rag-ai-assistant',
      title: 'RAG-AI Personal Assistant',
      category: 'AI / ML',
      year: '2025',
      tagline: 'Grounded knowledge assistant answering questions directly from your notes.',
      description:
        'A private retrieval-augmented generation workspace that indexes local PDFs, markdown journals, and code snippets so every answer cites the exact paragraph it came from.',
      highlights: [
        'Hybrid semantic + keyword chunk retrieval to minimize hallucinated answers',
        'Inline source citations linking straight back to the originating document',
        'Streaming chat UI with conversation history and prompt presets',
      ],
      tech: ['TypeScript', 'Python', 'FastAPI', 'Vector DB', 'React'],
      githubUrl: 'https://github.com',
      visualVariant: 'rag',
      accent: '#00ff99',
    },
    {
      slug: 'pulse-metrics',
      title: 'Pulse Metrics Board',
      category: 'Systems',
      year: '2024',
      tagline: 'Real-time service latency and error budget monitor for small teams.',
      description:
        'A minimal observability dashboard that turns noisy structured logs into readable uptime strips, p95 latency trends, and instant Slack alert previews.',
      highlights: [
        'Compact canvas sparklines rendering thousands of data points smoothly',
        'Configurable threshold alerts with deduplication windows',
        'Dark-first visual hierarchy optimized for low-light monitoring',
      ],
      tech: ['Go', 'TypeScript', 'React', 'Redis', 'Docker'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://example.com',
      visualVariant: 'telemetry',
      accent: '#FF5F56',
    },
  ] satisfies ProjectItem[],
};
