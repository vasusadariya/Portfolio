// Plain-text content for the Quick View and for search engines.
// The 3D scene reads WORK_TIMELINE / PROJECTS / SKILLS; keep them in sync.

export const PROFILE = {
  name: 'Vasu Sadariya',
  role: 'AI & Backend Engineer',
  summary: 'I build LLM pipelines, agent tooling and backend systems that hold up in production. Final-year Electronics & Communication student at NIT Surat (graduating 2027), open to SDE, backend and AI engineer roles.',
  location: 'Surat, India',
  email: 'vasu10.nit.dev@gmail.com',
  resume: '/Vasu_Resume.pdf',
  site: 'https://www.vasusadariya.dev',
  links: {
    github: 'https://github.com/vasusadariya',
    linkedin: 'https://www.linkedin.com/in/vasu-sadariya-701630232/',
  },
};

export interface ExperienceItem {
  org: string;
  role: string;
  period: string;
  points: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    org: 'CareerPassport.ai',
    role: 'AI Engineer Intern (founding team)',
    period: 'May – Jul 2026',
    points: [
      'Moved application-form generation to Inngest background jobs, removing about 1.1–1.45 s of page-load latency.',
      'Built the Mux video pipeline with signed playback URLs and webhooks.',
      'Fixed silent LLM output-parsing failures with Zod coercion in a Next.js 15 + NestJS + Prisma + Supabase monorepo.',
    ],
  },
  {
    org: 'Qwykli',
    role: 'Software Development Intern',
    period: '2025',
    points: [
      'Built REST APIs for a home-services platform across Delhi NCR handling 1,000+ daily requests.',
    ],
  },
  {
    org: 'AOSSIE — Agora Blockchain',
    role: 'Open-source contributor',
    period: '2025',
    points: [
      'Merged PR fixing conditional re-rendering in React, cutting unnecessary renders by 40%.',
    ],
  },
];

export const EDUCATION = [
  {
    org: 'NIT Surat (SVNIT)',
    role: 'B.Tech, Electronics & Communication Engineering',
    period: '2023 – 2027',
  },
];

export const LEADERSHIP = [
  'Chief Executive (Treasurer), Cutting Edge Visionaries — NIT Surat\'s Fintech chapter',
  'Joint Co-Curricular Affairs Secretary, Mindbend — Gujarat\'s largest techno-managerial fest',
];

export const ACHIEVEMENTS = [
  'Track winner, Toggle Wars (WeMakeDevs × Flagsmith), 2026 — Agent Skills track',
  '1st place, Google Winter of Code — HelperBuddy',
  'Top 8, DotSlash 8.0',
];

// The 3D models are licensed CC-BY / CC-BY-SA, which require visible credit.
export const CREDITS = [
  { title: 'Dalí, The Persistence of Memory (3D model)', author: 'arloopa', license: 'CC BY 4.0', url: 'https://sketchfab.com/3d-models/dalithe-persistence-of-memory-ab3e99facbdb4d9d8661d3f07815638e' },
  { title: 'Wanderer above the sea of fog (3D model)', author: 'betocarrillo', license: 'CC BY-SA 4.0', url: 'https://sketchfab.com/3d-models/wanderer-above-the-sea-of-fog-518e605e9b734c86aab5bc22f9797f77' },
  { title: 'Residential Window (3D model)', author: 'AleixoAlonso', license: 'CC BY 4.0', url: 'https://sketchfab.com/3d-models/residential-window-ae11104237314463a61251fd46ded4b4' },
];
