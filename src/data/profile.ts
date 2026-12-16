// Edit this file to update the site content.
export interface Project {
  title: string
  description: string
  tags: string[]
  href?: string
}

export const profile = {
  name: 'Thit Oo',
  roleHighlight: 'AI-Augmented',
  role: 'Software Engineer',
  tagline:
    'I began my career engineering Native Android apps,learning firsthand how every millisecond and megabyte affects real users. That foundation carried me into React, React Native, and modular web frontends, and today guides my current mission: building resilient APIs and microservices with Go and AWS. I build with AI, think first, and obsess over clean architecture and intuitive UX.',
  motto: 'Native Android roots. Cross-platform and web reach. Cloud-native future.',
  // One string per paragraph.
  about: [
    'Senior web and mobile engineer with 8+ years of experience building high-reliability apps with React, React Native, Next.js, TypeScript and native Android.',
    'I pair clean architecture with AI-augmented development: AI tooling helps me refactor faster, expand test coverage and keep technical debt low, without trading away code quality. I care about UX and UI, so what I ship is not only correct but also clear and pleasant to use.',
  ],
  skills: [
    'TypeScript',
    'JavaScript',
    'Java',
    'Golang',
    'React',
    'Native Android',
    'React Native',
    'Laravel',
    'Next.js',
    'Node.js',
    'Golang',
    'Laravel',
    'PostgreSQL',
    'CI/CD',
  ],
  // Day-to-day engineering tools.
  tools: [
    'Claude Cowork',
    'Claude Design',
    'Claude Code',
    'Vite',
    'Playwright',
    'Tailwind',
    'Git Actions',
    'SonarQube',
    'Snyk',
    'Sentry',
    'Firebase',
    'Revopush (OTA)',
    'Talsec (Mobile Security)',
    'Fastlane',
    'Amplitude',
    'CleverTap'
  ],
  links: {
    github: 'https://github.com/thitoo',
    email: '',
  },
}

export const projects: Project[] = [
  {
    title: 'Project One',
    description: 'A short description of what it does and the problem it solves.',
    tags: ['React', 'TypeScript'],
    href: 'https://github.com/thitoo',
  },
  {
    title: 'Project Two',
    description: 'Another project. Mention impact, scale, or what you learned.',
    tags: ['Node.js', 'AWS'],
  },
  {
    title: 'Project Three',
    description: 'A third project worth showing off.',
    tags: ['Tailwind', 'Vite'],
  },
]
