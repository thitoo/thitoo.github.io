// Edit this file to update the site content.
export type MissionStatus = 'live' | 'building' | 'planned'

export interface Mission {
  /** Shown as "mission 01 · web". */
  kind: string
  status: MissionStatus
  title: string
  description: string
  tags: string[]
  /** Links are only rendered when set, so there are no dead buttons. */
  caseStudy?: string
  live?: string
}

export interface PathStop {
  label: string
  period: string
  title: string
  org: string
  summary: string
}

export interface LogEntry {
  number: string
  title: string
  tag: string
  date: string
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
    'Next.js',
    'Node.js',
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
    'GitHub Actions',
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
    linkedin: '',
  },
}

// How I work (page 3).
export const toolkit = {
  intro: 'Engineering with product sense: build it right, check that it worked, and keep the team shipping.',
  cards: [
    {
      icon: 'code',
      title: 'Build',
      text: 'Native Android, React Native and web frontends, now extending into Go and AWS services.',
    },
    {
      icon: 'chart',
      title: 'Measure',
      text: 'Instrument what ships with Amplitude, CleverTap and Sentry, so the next decision follows real usage.',
    },
    {
      icon: 'users',
      title: 'Deliver',
      text: 'Run Scrum with product, BA, design, QA and engineering, turning requirements into sprints that ship.',
    },
  ],
} as const

// Missions (page 4). Entries in [BRACKETS] are placeholders from the design: replace them with real content.
export const missions: Mission[] = [
  {
    kind: 'web',
    status: 'live',
    title: 'thitoo.github.io',
    description:
      'This site: a themed personal portfolio with an animated alien, light and dark modes, and privacy-friendly analytics.',
    tags: ['Vite', 'Tailwind', 'Umami'],
    live: 'https://thitoo.github.io',
  },
  {
    kind: 'mobile',
    status: 'building',
    title: '[PROJECT NAME]',
    description: '[One line: the problem, what you built, and the result.]',
    tags: ['[STACK]', '[STACK]'],
  },
  {
    kind: 'backend',
    status: 'building',
    title: '[PROJECT NAME]',
    description: '[One line: the problem, what you built, and the result.]',
    tags: ['[STACK]', '[STACK]'],
  },
  {
    kind: 'ai tooling',
    status: 'planned',
    title: '[PROJECT NAME]',
    description: '[One line: the problem, what you built, and the result.]',
    tags: ['[STACK]', '[STACK]'],
  },
]

// Flight path (page 5). Newest first. Entries in [BRACKETS] are placeholders from the design.
export const path: PathStop[] = [
  {
    label: 'current mission',
    period: '[YYYY] → now',
    title: 'Backend & cloud engineering',
    org: '[COMPANY / PERSONAL]',
    summary: 'Building resilient APIs and microservices with Go and AWS.',
  },
  {
    label: 'ground control',
    period: '[YYYY] → now',
    title: 'Scrum Master & Project Manager',
    org: '[COMPANY]',
    summary: 'Running Scrum for product, BA, design, QA and engineering teams.',
  },
  {
    label: 'cross-platform orbit',
    period: '[YYYY] → [YYYY]',
    title: 'Senior Web & Mobile Engineer',
    org: '[COMPANY]',
    summary: 'React, React Native, Next.js and TypeScript at high reliability.',
  },
  {
    label: 'launch pad',
    period: '[YYYY] → [YYYY]',
    title: 'Native Android Engineer',
    org: '[COMPANY]',
    summary: 'Native Android in Java, where every millisecond and megabyte counts.',
  },
]

// Captain's log (page 6). Dates in [BRACKETS] are placeholders from the design.
export const logs: LogEntry[] = [
  { number: '006', title: 'Learning Go from scratch as a frontend engineer', tag: '#golang', date: '[DATE]' },
  { number: '005', title: 'AI-augmented refactoring without trading away code quality', tag: '#ai-dev', date: '[DATE]' },
  { number: '004', title: 'What sprint reviews taught me about product thinking', tag: '#product', date: '[DATE]' },
  { number: '003', title: 'Native Android lessons that still shape my React Native work', tag: '#mobile', date: '[DATE]' },
]
