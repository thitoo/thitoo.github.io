// Edit this file to update the site content.
export type MissionStatus = "live" | "building" | "planned";

export interface Mission {
  /** Shown as "mission 01 · web". */
  kind: string;
  status: MissionStatus;
  title: string;
  description: string;
  tags: string[];
  /** Image URL under public/, e.g. "/logos/better.svg" (square works best), or "alien" for the alien head. Omit for the "Logo" placeholder tile. */
  logo?: string;
  /** Links are only rendered when set, so there are no dead buttons. */
  caseStudy?: string;
  /** One or more live links, e.g. a web app and a store listing. Each renders as "live · label". */
  live?: MissionLink[];
}

export interface MissionLink {
  /** Shown after "live", e.g. "web" or "mobile". */
  label: string;
  href: string;
}

export interface PathStop {
  label: string;
  period: string;
  title: string;
  org: string;
  summary: string;
}

export interface LogEntry {
  number: string;
  title: string;
  tag: string;
  date: string;
  href?: string;
}

export const profile = {
  name: "Thit Oo",
  roleHighlight: "AI-Augmented",
  role: "Software Engineer",
  tagline:
    "I began my career engineering Native Android apps,learning firsthand how every millisecond and megabyte affects real users. That foundation carried me into React, React Native, and modular web frontends, and today guides my current mission: building resilient APIs and microservices with Go and AWS. I build with AI, think first, and obsess over clean architecture and intuitive UX.",
  motto:
    "Native Android roots. Cross-platform and web reach. AI-Augmented Fullstack Engineer in-progress.",
  // One string per paragraph.
  about: [
    "Senior software engineer with 8+ years of experience building high-reliability apps with React, React Native, Next.js, TypeScript, Go and Native Android.",
    "I pair clean architecture with AI-augmented development: AI tooling helps me refactor faster, expand test coverage and keep technical debt low, without trading away code quality. I care about UX and UI, so what I ship is not only correct but also clear and pleasant to use.",
  ],
  skills: [
    "TypeScript",
    "JavaScript",
    "Java",
    "Golang",
    "React",
    "Native Android",
    "React Native",
    "Next.js",
    "Node.js",
    "Laravel",
    "PostgreSQL",
    "CI/CD",
  ],

  // Day-to-day engineering tools.
  tools: [
    "Claude Cowork",
    "Claude Design",
    "Claude Code",
    "Vite",
    "Playwright",
    "Tailwind",
    "MUI",
    "GitHub Actions",
    "SonarQube",
    "Snyk",
    "Sentry",
    "Firebase",
    "Revopush (OTA)",
    "Talsec (Mobile Security)",
    "Fastlane (Mobile CI/CD)",
    "Amplitude",
    "CleverTap",
  ],
  links: {
    github: "https://github.com/thitoo",
    email: "thitoo07@gmail.com",
    linkedin: "https://www.linkedin.com/in/thit-oo-a021a1b4",
  },
};

// How I work (page 3).
export const toolkit = {
  intro:
    "Engineering with product sense: build it right, check that it worked, and keep the team shipping.",
  cards: [
    {
      icon: "code",
      title: "Build",
      text: "Native Android, React Native and web frontends, now extending into Go and AWS services.",
    },
    {
      icon: "chart",
      title: "Measure",
      text: "Instrument what ships with Amplitude, CleverTap, Sentry, Snyx, Talsec and Sonarqube, so the next decision follows real usage.",
    },
    {
      icon: "users",
      title: "Deliver",
      text: "Run Scrum with product, BA, design, QA and engineering, turning requirements into sprints that ship.",
    },
  ],
} as const;

// Missions (page 4). Entries in [BRACKETS] are placeholders from the design: replace them with real content.
export const missions: Mission[] = [
  {
    kind: "Full-stack web app",
    status: "building",
    title: "Ecommerce & Delivery Platform",
    logo: "/logos/yakkan.png",
    description:
      "In progress: my own idea, built end to end with Claude AI to see how far it can go, and aimed at real work usage rather than a demo.",
    tags: [
      "Claude",
      "Laravel",
      "Inertia",
      "Go",
      "PostgreSQL",
      "Typescript",
      "React",
      "React Native",
      "Vite",
      "Tailwind & shadcn",
    ],
  },
  {
    kind: "web & mobile",
    status: "building",
    title: "Better",
    logo: "/logos/better.png",
    description:
      "Better is one-stop digital financial services app for Myanmar, and it's desireable product for Buy Now Pay Later (BNPL) & Loans for consumer.",
    tags: [
      "Claude",
      "Typescript",
      "React",
      "React native",
      "Nextjs",
      "Tailwind & shadcn",
      "Microservices backend",
    ],
  },
  {
    kind: "web",
    status: "live",
    title: "thitoo.github.io",
    logo: "alien",
    description:
      "This site: a themed personal portfolio with an animated alien, light and dark modes, and privacy-friendly analytics.",
    tags: ["Claude", "Typescript", "React", "Vite", "Tailwind", "Umami", "Web3Forms"],
    live: [{ label: "web", href: "https://thitoo.github.io" }],
  },
  {
    kind: "web & mobile",
    status: "live",
    title: "PLUS+",
    logo: "/logos/plus+.png",
    description:
      "PLUS+ is an innovative employee benefit financing platform designed to enhance financial well-being and satisfaction among employees of partnered organizations in Myanmar. It enables workers to access lifestyle products and services through an affordable lease-to-buy program with flexible monthly repayments deducted directly from their salary.",
    tags: [
      "Javascript",
      "Typescript",
      "React",
      "React Native",
      "React Navigation",
      "Next.js",
      "Redux",
      "Fastlane",
      "Talsec",
      "Revopush",
      "Amplitude",
      "CleverTap",
      "Firebase",
      "Reanimated",
    ],
    live: [
      {
        label: "android",
        href: "https://play.google.com/store/apps/details?id=com.yomafleet.plus",
      },
      {
        label: "ios",
        href: "https://apps.apple.com/us/app/plus-app/id6451835304",
      }
    ],
  },
  {
    kind: "mobile",
    status: "live",
    title: "CAR SHARE",
    logo: "/logos/car-share.png",
    description:
      "Car Share is a self-drive, keyless, cashless car-sharing service and one of Myanmar’s most advanced mobility solutions. Designed for modern, on-demand transportation, it enables users to reserve, access, and drive vehicles without the need for traditional car rental procedures.",
    tags: [
      "Javascript",
      "Typescript",
      "React",
      "React Native",
      "React Navigation",
      "Next.js",
      "Redux",
      "BLE",
      "Beacon",
      "Fastlane",
      "Talsec",
      "Revopush",
      "Amplitude",
      "Firebase",
      "Reanimated",
    ],
    live: [
      {
        label: "android",
        href: "https://play.google.com/store/apps/details?id=com.yomafleet.carshare",
      },
      {
        label: "ios",
        href: "https://apps.apple.com/us/app/yoma-car-share/id1607268398",
      }
    ],
  },
  {
    kind: "mobile",
    status: "live",
    title: "DRIVER",
    logo: "/logos/driver.png",
    description:
      "Car Share Driver App is required for Extra Drivers to access the Yoma Car Share car that has been reserved by a Yoma Car Share member on the Car Share App. For login and reservation details, please contact the respective Car Share member who authorized the Extra Driver access.",
    tags: [
      "Javascript",
      "Typescript",
      "React",
      "React Native",
      "React Navigation",
      "Next.js",
      "Redux",
      "BLE",
      "Beacon",
      "Fastlane",
      "Talsec",
      "Revopush",
      "Amplitude",
      "Firebase",
      "Reanimated",
    ],
    live: [
      {
        label: "android",
        href: "https://play.google.com/store/apps/details?id=com.yomafleet.carsharedriver",
      },
      {
        label: "ios",
        href: "https://apps.apple.com/us/app/yoma-car-share-driver/id1633961520",
      }
    ],
  },
  {
    kind: "web & mobile",
    status: "live",
    title: "DIETIS",
    logo: "/logos/dietis.png",
    description:
      "Dietis is a patient-facing mobile application built to connect individuals managing chronic conditions or dietary goals directly with their dietitians and physicians.",
    tags: ["Typescript", "React", "React Native", "NextJs", "UX/UI", "Design"],
    live: [
      {
        label: "mobile",
        href: "https://play.google.com/store/apps/details?id=fr.dietis.patient",
      },
      { label: "web", href: "https://dietis.fr" },
    ],
  },
  {
    kind: "mobile",
    status: "live",
    title: "Actxa",
    logo: "/logos/actxa.png",
    description:
      "Actxa is one of the fitness application wihich is using actxa device. Retrieve fitness data using bluetooth connection. The application can see fitness, workout, weight record for daily.",
    tags: [
      "Java",
      "Native Android",
      "Bluetooth",
      "Chart",
      "Map",
      "Notification",
      "API Integration",
    ],
    live: [
      {
        label: "mobile",
        href: "https://play.google.com/store/apps/details?id=com.actxa.actxa",
      },
    ],
  },
];

// Flight path (page 5). Newest first. Entries in [BRACKETS] are placeholders from the design.
export const path: PathStop[] = [
  {
    label: "current mission",
    period: "2025 → now",
    title: "Backend & cloud engineering",
    org: "PERSONAL",
    summary: "Building resilient APIs and microservices with Go and AWS.",
  },
  {
    label: "ground control",
    period: "2025 → now",
    title: "Scrum Master",
    org: "Yoma Fleet",
    summary: "Running Scrum for product, BA, design, QA and engineering teams.",
  },
  {
    label: "cross-platform orbit",
    period: "2018 → now",
    title: "Senior Software Engineer",
    org: "Yoma Fleet",
    summary: "React, React Native, Next.js and TypeScript at high reliability.",
  },
  {
    label: "launch pad",
    period: "2014 → 2017",
    title: "Native Android Engineer",
    org: "AdventSoft",
    summary:
      "Native Android in Java, where every millisecond and megabyte counts.",
  },
];

// Captain's log (page 6). Dates in [BRACKETS] are placeholders from the design.
export const logs: LogEntry[] = [
  {
    number: "006",
    title: "Learning fullstack development from scratch as a frontend engineer",
    tag: "#golang",
    date: "In Progress",
  },
  {
    number: "005",
    title: "AI-augmented refactoring without trading away code quality",
    tag: "#ai-dev",
    date: "2025",
  },
  {
    number: "004",
    title: "What sprint reviews taught me about product thinking",
    tag: "#product",
    date: "2023",
  },
  {
    number: "003",
    title: "What modern web development changed about how I ship",
    tag: "#web",
    date: "2020",
  },
  {
    number: "002",
    title: "Native habits that still guide my cross-platform apps",
    tag: "#corss-platform",
    date: "2018",
  },
  {
    number: "001",
    title: "Native Android lessons that still shape my React Native work",
    tag: "#mobile",
    date: "2013",
  },
];
