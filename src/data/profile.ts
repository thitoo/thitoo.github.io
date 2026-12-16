// Edit this file to update the site content.
export interface Project {
  title: string
  description: string
  tags: string[]
  href?: string
}

export const profile = {
  name: 'Thitoo',
  role: 'Software Engineer',
  tagline: 'I build reliable, well-crafted software for the web.',
  about:
    'Replace this with a short paragraph about your background, what you enjoy working on, and what you are looking for.',
  skills: ['TypeScript', 'React', 'Node.js', 'AWS', 'Terraform', 'PostgreSQL'],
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
