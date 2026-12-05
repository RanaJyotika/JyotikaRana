/**
 * ─────────────────────────────────────────────────────────────
 *  All portfolio content lives here. Edit this file to update
 *  the site: no component changes needed.
 *  Items marked TODO are placeholders to replace with real info.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Jyotika',
  title: 'Software Engineer',
  roles: ['Full Stack Developer', 'React & Next.js Developer', 'Node.js & API Builder', 'AI-powered App Builder'],
  tagline:
    'I design and build fast, accessible, delightful web products end to end, from pixel-perfect interfaces to the APIs and databases behind them.',
  location: 'India', // TODO: city, country
  timezone: 'Asia/Kolkata',
  email: 'ijyotika@gmail.com',
  /** Put your résumé at public/resume.pdf: the Résumé button downloads it. */
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Jyotika-Resume.pdf',
  available: true,
  // Leave a link empty ('') to hide that icon everywhere on the site.
  socials: {
    github: 'https://github.com/RanaJyotika',
    linkedin: '', // TODO: add your LinkedIn URL
  },
}

export type Stat = { value: number; suffix: string; label: string; decimals?: number }

export const about = {
  paragraphs: [
    'Every great product starts with a simple idea and the curiosity to see where it goes. I love turning a blank screen into something that feels effortless, thoughtful and genuinely useful.',
    "I craft interfaces with React and Next.js and build the logic behind them with Node.js and databases, because the little details matter most. Lately I'm exploring how Gemini and OpenAI can make everyday tech a little smarter and more human.",
  ],
  stats: [
    { value: 15, suffix: '+', label: 'Projects built' },
    { value: 9.2, suffix: '', label: 'B.Tech CGPA', decimals: 1 },
    { value: 20, suffix: '+', label: 'Technologies' },
  ] as Stat[],
  currently: ['Working as a Full Stack Developer', 'Building AI-powered products', 'Diving deeper into system design and scalable architecture'],
}

export type SkillGroup = { title: string; blurb: string; items: string[] }

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    blurb: 'Interfaces that feel fast and look sharp.',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'shadcn/ui', 'Framer Motion', 'HTML', 'CSS'],
  },
  {
    title: 'Backend',
    blurb: 'APIs that scale and stay maintainable.',
    items: ['Node.js', 'Express', 'REST', 'Socket.io', 'Python', 'NextAuth', 'Clerk', 'JWT'],
  },
  {
    title: 'Data',
    blurb: 'Modelling, querying and storing data well.',
    items: ['MongoDB', 'Mongoose', 'MySQL', 'Prisma', 'Appwrite', 'Sanity'],
  },
  {
    title: 'AI, DevOps & Tools',
    blurb: 'Shipping reliably, with a bit of AI magic.',
    items: ['Gemini', 'OpenAI', 'Stripe', 'Git', 'Vercel', 'Vite', 'Postman', 'C++'],
  },
]

export type Experience = {
  period: string
  role: string
  company: string
  description: string
  highlights: string[]
  stack: string[]
}

// TODO: fill in your company name, start date, what you work on and the tech you use.
export const experience: Experience[] = [
  {
    period: '2025 — Present', // TODO: e.g. 'Jul 2025 — Present'
    role: 'Full Stack Developer',
    company: 'IT Company', // TODO: company name
    description: 'Building and maintaining full stack web applications end to end, from interface to API to database.',
    highlights: [
      'Building an AI voice agent with Sarvam AI, Gemini and a GPT voice agent that places and handles customer calls for order confirmations, bookings and outbound campaigns',
      // TODO: 1–3 more lines about what you built and its impact, e.g.
      // 'Built an order-management dashboard used daily by the ops team',
    ],
    stack: [], // TODO: e.g. ['Next.js', 'TypeScript', 'Node.js', 'MongoDB']
  },
]

export type Education = {
  degree: string
  field: string
  school: string
  location?: string
  period: string
  /** Your grade. Use max: 10 (or 4) for CGPA/GPA, max: 100 for a percentage. */
  score: { value: number; max: number; label: string }
  highlights: string[]
  coursework?: string[]
}

// Newest first. Add more entries (e.g. Class XII) by copying a block.
export const education: Education[] = [
  {
    degree: 'B.Tech',
    field: 'Computer Science & Engineering',
    school: 'I.K. Gujral Punjab Technical University',
    location: 'Punjab, India',
    period: '2021 — 2025',
    score: { value: 9.2, max: 10, label: 'CGPA' },
    highlights: [
      'Minor project: Uniport, a full stack AI SaaS platform built with a team',
      // TODO: add achievements (hackathons, clubs, certifications…)
    ],
    coursework: ['Data Structures', 'Algorithms', 'Operating Systems', 'DBMS', 'Computer Networks', 'OOP'],
  },
]

export type Project = {
  name: string
  tagline: string
  description: string
  stack: string[]
  github?: string
  live?: string
  /** Two colours used to paint the project's animated preview. */
  palette: [string, string]
  kind: 'editor' | 'shop' | 'dashboard' | 'ai' | 'landing' | 'bento' | 'voice'
  featured?: boolean
  /** Small label under the tagline, e.g. 'University project'. */
  badge?: string
  /** Optional status note, e.g. 'Not hosted yet' or 'Currently offline'. */
  status?: string
}

export const projects: Project[] = [
  {
    name: 'AI Voice Agent',
    tagline: 'AI that makes and handles real phone calls',
    description:
      'An AI calling agent that places and handles customer calls on its own: confirming orders, managing bookings and running outbound campaigns, with natural back-and-forth conversation instead of rigid IVR menus. Powered by Sarvam AI, Gemini and a GPT voice agent.',
    stack: ['Sarvam AI', 'Gemini', 'OpenAI'],
    palette: ['#34d399', '#22d3ee'],
    kind: 'voice',
    featured: true,
    badge: 'Company project',
    status: 'Not hosted yet',
  },
  {
    name: 'NextRoleAI',
    tagline: 'Your AI career coach',
    description:
      'Practise for interviews with AI-generated questions and instant feedback, then build ATS-friendly resumes, CVs and cover letters, with industry insights to help plan your next move.',
    stack: ['Next.js', 'Prisma', 'Clerk', 'Gemini'],
    github: 'https://github.com/RanaJyotika/NextRoleAI',
    live: 'https://next-role-ai.vercel.app/',
    palette: ['#60a5fa', '#a78bfa'],
    kind: 'ai',
    featured: true,
    badge: 'University project',
  },
  {
    name: 'Arika',
    tagline: 'All-in-one growth platform for coders',
    description:
      'Personal developer profiles with live LeetCode stats, a community to discover other coders, AI-generated aptitude tests with results and leaderboards, and Google sign-in. Installable as a PWA.',
    stack: ['Next.js', 'TypeScript', 'MongoDB', 'NextAuth', 'Gemini', 'shadcn/ui'],
    github: 'https://github.com/RanaJyotika/Arika',
    palette: ['#8b5cf6', '#22d3ee'],
    kind: 'dashboard',
    featured: true,
  },
  {
    name: 'Uniport',
    tagline: 'One port for many AI tools',
    description:
      'Multiple AI agents in one dashboard: a ChatGPT-style assistant for coding questions plus image, music and video generation, with usage limits, Stripe subscriptions for Pro access and a support chatbot. Built as a team.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'MySQL', 'Clerk', 'Stripe', 'OpenAI', 'Gemini'],
    github: 'https://github.com/RanaJyotika/Uniport',
    // live: 'https://uniport.vercel.app/', // TODO: uncomment once the deployment is back up
    palette: ['#f472b6', '#a78bfa'],
    kind: 'ai',
    badge: 'University project',
    status: 'Currently offline',
  },
  {
    name: 'This Portfolio',
    tagline: 'Interactive, animated developer portfolio',
    description:
      "The site you're on: a cursor-reactive particle field, spotlight and 3D tilt cards, light and dark themes with a circular reveal, and smooth animations on every screen size.",
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    // TODO: add github / live links once it's pushed and deployed
    palette: ['#22d3ee', '#8b5cf6'],
    kind: 'landing',
  },
  {
    name: 'Brainwave',
    tagline: 'Modern UI/UX landing experience',
    description:
      'A visually rich, fully responsive website with parallax scrolling, bento-box layouts, intricate Tailwind geometry and glowing gradients, built from reusable components.',
    stack: ['React', 'Vite', 'Tailwind CSS'],
    github: 'https://github.com/RanaJyotika/Brainwave',
    live: 'https://brainwave-react.vercel.app',
    palette: ['#fb923c', '#f472b6'],
    kind: 'bento',
    badge: 'University project',
  },
]

export type MiniProject = { name: string; description: string; stack: string[]; github?: string; live?: string }

/** Smaller projects shown as compact cards under the main ones. */
export const otherProjects: MiniProject[] = [
  {
    name: 'ChitChat',
    description: 'Real-time chat app with JWT auth, online presence and instant messaging.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.io'],
    github: 'https://github.com/RanaJyotika/ChitChat',
  },
  {
    name: 'BingeGoat',
    description: 'Movie discovery app with search and a trending-movies algorithm powered by Appwrite.',
    stack: ['React', 'Appwrite', 'Tailwind CSS'],
    github: 'https://github.com/RanaJyotika/BingeGoat',
    live: 'https://bingegoat.netlify.app/',
  },
  {
    name: 'YC Directory',
    description: 'Startup pitch directory with GitHub login, live content and markdown pitches.',
    stack: ['Next.js', 'Sanity', 'NextAuth', 'Tailwind CSS'],
    github: 'https://github.com/RanaJyotika/yc-directory',
  },
  {
    name: 'iDO',
    description: 'A simple, fast to-do list app with a clean interface.',
    stack: ['React', 'Tailwind CSS'],
    github: 'https://github.com/RanaJyotika/iDO',
    live: 'https://ido-taskmanager.netlify.app/',
  },
  {
    name: 'Todo-MERN',
    description: 'Full stack MERN to-do app with CRUD operations on MongoDB Atlas.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    github: 'https://github.com/RanaJyotika/Todo-MERN',
  },
]
