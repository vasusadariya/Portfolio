import { Project } from "../types";

// Shown in the 3D carousel, newest first. Keep this to about 8 so the tiles
// don't overlap on the half circle.
export const PROJECTS: Project[] = [
  {
    title: 'Prove-It Agent Skill',
    quiet: { title: 'prove-it', line: 'an agent skill that tests a change, rolls it out, then deletes the flag.' },
    date: 'Nov 2026',
    badge: 'Track winner — Toggle Wars',
    subtext: 'An Agent Skill that walks a coding agent through a whole Flagsmith feature-flag job: A/B test a change, roll the winner out in safe steps with auto-rollback, then open a PR that deletes the dead flag. A human approves every step that touches users.',
    stack: ['Agent Skills', 'Flagsmith API', 'Python', 'GitHub PRs'],
    urls: [
      { text: 'GitHub', url: 'https://github.com/vasusadariya/flagsmith-prove-it' },
      { text: 'Live', url: 'https://flagsmith-two.vercel.app/' },
    ],
  },
  {
    title: 'Radar',
    quiet: { title: 'radar', line: 'reads startup-funding news every few hours and keeps my job hunt honest.' },
    date: 'Nov 2026',
    subtext: 'A personal job-hunt command center: an LLM worker reads startup-funding news every few hours, scores each lead for fit, and tracks it on a kanban from first sight to offer, all on free tiers.',
    stack: ['Next.js', 'Drizzle', 'Gemini', 'Chrome extension'],
    url: 'https://github.com/vasusadariya/radar',
  },
  {
    title: 'LeadSync',
    quiet: { title: 'leadsync', line: 'conference follow-ups that work with no internet at all.' },
    date: 'Jul 2026',
    subtext: 'Offline-first conference follow-up PWA for an investment advisory firm: capture contacts by visiting-card OCR or QR with no internet, attach audio notes, and sync when back online. Built at Hack The Tank 3.0.',
    stack: ['PWA', 'IndexedDB', 'Service Workers', 'Tesseract.js'],
    url: 'https://github.com/vasusadariya/LeadSync',
  },
  {
    title: 'Qwykli Platform',
    quiet: { title: 'qwykli', line: 'home services across delhi ncr, apis that held up.' },
    date: 'May 2025',
    subtext: 'Home-services platform connecting customers and service providers across Delhi NCR, with REST APIs handling 1,000+ daily requests.',
    stack: ['Node.js', 'Express', 'MongoDB', 'React'],
    urls: [
      { text: 'App', url: 'https://github.com/vasusadariya/qwykli-Frontend-final' },
      { text: 'API', url: 'https://github.com/vasusadariya/Local-Services-Backend-Qwykli' },
    ],
  },
  {
    title: 'Helper-Buddy',
    quiet: { title: 'helper-buddy', line: 'a marketplace with roles, payments and a first place.' },
    date: 'Mar 2025',
    badge: '1st place — Google Winter of Code',
    subtext: 'A role-based service marketplace connecting users with service partners, with an admin dashboard, analytics, secure auth and Razorpay payments.',
    stack: ['Next.js', 'MongoDB', 'Razorpay'],
    urls: [
      { text: 'GitHub', url: 'https://github.com/vasusadariya/HelperBuddy' },
      { text: 'Live', url: 'https://helpperbuddy.vercel.app' },
    ],
  },
  {
    title: 'MyGovt',
    quiet: { title: 'mygovt', line: 'voting with ipfs and hashes on a chain.' },
    date: 'Feb 2025',
    subtext: 'An online voting system built at DotSlash 8.0 with role-based auth, IPFS for decentralised document storage and blockchain-anchored hashes.',
    stack: ['Firebase', 'MongoDB', 'IPFS', 'Solidity'],
    urls: [
      { text: 'GitHub', url: 'https://github.com/vasusadariya/MyGovt' },
      { text: 'Live', url: 'https://my-govt-ruddy.vercel.app' },
    ],
  },
  {
    title: 'Agora Open Source',
    quiet: { title: 'agora', line: 'open source with aossie: 40% fewer re-renders.' },
    date: 'Jan 2025',
    subtext: 'Merged PR to AOSSIE\'s Agora Blockchain fixing conditional re-rendering issues in React, cutting unnecessary renders by 40%.',
    stack: ['React', 'Open source'],
    url: 'https://github.com/vasusadariya/Agora-Blockchain',
  },
  {
    title: 'Decentralized Healthcare',
    quiet: { title: 'healthcare, on chain', line: 'patient records kept in smart contracts.' },
    date: 'Jan 2025',
    subtext: 'Healthcare platform that stores patient records in a decentralised way using smart contracts.',
    stack: ['Solidity', 'ethers.js', 'Hardhat'],
    url: 'https://github.com/vasusadariya/Healthcare',
  },
];

// Older work: listed in the Quick View only, not in the 3D carousel.
export const ARCHIVED_PROJECTS: Project[] = [
  {
    title: 'Portfolio',
    quiet: { title: 'this site', line: 'a 3d portfolio in three.js, and this quieter twin.' },
    date: 'Mar 2025',
    subtext: 'This site: an interactive 3D portfolio built with Next.js, Three.js and React Three Fiber.',
    stack: ['Next.js', 'Three.js', 'R3F', 'GSAP'],
    url: 'https://github.com/vasusadariya/portfolio',
  },
  {
    title: 'Chat App',
    quiet: { title: 'chat app', line: 'rooms, sockets and jwt.' },
    date: 'Dec 2024',
    subtext: 'Real-time room-based chat with Socket.io and JWT auth.',
    stack: ['Socket.io', 'Node.js', 'JWT'],
    url: 'https://github.com/vasusadariya/real-time-chat',
  },
  {
    title: 'MindMesh',
    quiet: { title: 'mindmesh', line: 'a place to post your mind\'s mesh.' },
    date: 'Nov 2024',
    subtext: 'Full-stack blogging platform built with React, JWT, PostgreSQL and Prisma ORM.',
    stack: ['React', 'PostgreSQL', 'Prisma'],
    url: 'https://github.com/vasusadariya/MindMesh',
  },
];

export const SKILLS: Project[] = [
  {
    title: 'Languages',
    date: 'Skills',
    subtext: 'TypeScript, JavaScript, Python, C++, C, SQL, Solidity',
  },
  {
    title: 'AI & LLM',
    date: 'Skills',
    subtext: 'LLM pipelines, structured outputs (Zod), Agent Skills, RAG, Gemini & OpenAI APIs, background jobs with Inngest',
  },
  {
    title: 'Backend & Frameworks',
    date: 'Skills',
    subtext: 'Node.js, NestJS, Express.js, Next.js, React.js, FastAPI, REST, WebSockets, Tailwind CSS',
  },
  {
    title: 'Data & Infra',
    date: 'Skills',
    subtext: 'PostgreSQL, Supabase, Prisma, Drizzle, MongoDB, Docker, GitHub Actions, Turborepo, Vercel',
  },
];
