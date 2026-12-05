import type { IconType } from 'react-icons'
import {
  SiDocker, SiExpress, SiFigma, SiFirebase, SiFramer, SiGit, SiGithubactions, SiGraphql, SiJavascript, SiJest,
  SiLinux, SiMongodb, SiMysql, SiNestjs, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPostman, SiPrisma, SiPython,
  SiReact, SiRedis, SiRedux, SiSocketdotio, SiTailwindcss, SiTypescript, SiVercel, SiFastapi, SiStripe, SiCplusplus,
  SiShadcnui, SiHtml5, SiCss, SiClerk, SiJsonwebtokens, SiMongoose, SiAppwrite, SiSanity, SiGooglegemini, SiVite, SiNetlify,
} from 'react-icons/si'
import { FaAws, FaJava } from 'react-icons/fa6'
import { AudioLines, Braces, Brain, Cpu, KeyRound, Network, Sparkles } from 'lucide-react'

type TechMeta = { icon: IconType | typeof Braces; color: string }

/** Brand colours; `currentColor` entries adapt to the theme. */
export const tech: Record<string, TechMeta> = {
  React: { icon: SiReact, color: '#61DAFB' },
  'Next.js': { icon: SiNextdotjs, color: 'currentColor' },
  TypeScript: { icon: SiTypescript, color: '#3178C6' },
  JavaScript: { icon: SiJavascript, color: '#F7DF1E' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#38BDF8' },
  Redux: { icon: SiRedux, color: '#764ABC' },
  'Framer Motion': { icon: SiFramer, color: '#E93CAC' },
  'Node.js': { icon: SiNodedotjs, color: '#5FA04E' },
  Express: { icon: SiExpress, color: 'currentColor' },
  NestJS: { icon: SiNestjs, color: '#E0234E' },
  GraphQL: { icon: SiGraphql, color: '#E10098' },
  REST: { icon: Network, color: '#22D3EE' },
  'Socket.io': { icon: SiSocketdotio, color: 'currentColor' },
  Python: { icon: SiPython, color: '#3776AB' },
  FastAPI: { icon: SiFastapi, color: '#009688' },
  PostgreSQL: { icon: SiPostgresql, color: '#4169E1' },
  MongoDB: { icon: SiMongodb, color: '#47A248' },
  MySQL: { icon: SiMysql, color: '#4479A1' },
  Redis: { icon: SiRedis, color: '#FF4438' },
  Prisma: { icon: SiPrisma, color: 'currentColor' },
  Firebase: { icon: SiFirebase, color: '#FFCA28' },
  Docker: { icon: SiDocker, color: '#2496ED' },
  AWS: { icon: FaAws, color: '#FF9900' },
  'GitHub Actions': { icon: SiGithubactions, color: '#2088FF' },
  Git: { icon: SiGit, color: '#F05032' },
  Linux: { icon: SiLinux, color: 'currentColor' },
  Vercel: { icon: SiVercel, color: 'currentColor' },
  Jest: { icon: SiJest, color: '#C21325' },
  Figma: { icon: SiFigma, color: '#F24E1E' },
  Postman: { icon: SiPostman, color: '#FF6C37' },
  Stripe: { icon: SiStripe, color: '#635BFF' },
  'C++': { icon: SiCplusplus, color: '#00599C' },
  Java: { icon: FaJava, color: '#E76F00' },
  LLM: { icon: Brain, color: '#A78BFA' },
  DSA: { icon: Cpu, color: '#22D3EE' },
  'shadcn/ui': { icon: SiShadcnui, color: 'currentColor' },
  HTML: { icon: SiHtml5, color: '#E34F26' },
  CSS: { icon: SiCss, color: '#663399' },
  NextAuth: { icon: KeyRound, color: '#A78BFA' },
  Clerk: { icon: SiClerk, color: '#6C47FF' },
  JWT: { icon: SiJsonwebtokens, color: 'currentColor' },
  Mongoose: { icon: SiMongoose, color: '#880000' },
  Appwrite: { icon: SiAppwrite, color: '#FD366E' },
  Sanity: { icon: SiSanity, color: '#F03E2F' },
  Gemini: { icon: SiGooglegemini, color: '#8E75B2' },
  OpenAI: { icon: Sparkles, color: '#10A37F' },
  'Sarvam AI': { icon: AudioLines, color: '#F97316' },
  Vite: { icon: SiVite, color: '#646CFF' },
  Netlify: { icon: SiNetlify, color: '#00C7B7' },
}

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const meta = tech[name] ?? { icon: Braces, color: 'currentColor' }
  const Icon = meta.icon
  return <Icon className={className} style={{ color: meta.color }} aria-hidden />
}
