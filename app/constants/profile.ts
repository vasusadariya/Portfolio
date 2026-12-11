// Plain-text content for the Quick View and for search engines.
// The 3D scene reads WORK_TIMELINE / PROJECTS / SKILLS; keep them in sync.

export const PROFILE = {
  name: 'Vasu Sadariya',
  role: 'AI & Backend Engineer',
  summary: 'I build LLM pipelines, agent tooling and backend systems that hold up in production. Final-year Electronics & Communication student at NIT Surat (graduating 2027), open to SDE, backend and AI engineer roles.',
  location: 'Surat, India',
  email: 'vasu10.nit.dev@gmail.com',
  resume: '/VASU_SADARIYA_RESUME.pdf',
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

// "The quiet version": the Quick View's voice. Links are written as
// [text](url) and turned into real links by the Quick View.
export const QUIET = {
  headline: ['between logic', '& art, i build.'],
  signature: '— vasu, ai & backend engineer',
  letter: [
    'hi, you found the quiet version.',
    'i\'m vasu, finishing electronics & communication at [nit surat](https://www.svnit.ac.in/), class of 2027.',
    'i like the parts of software nobody sees: the pipelines that think, the queues that wait, the agents that ask before they act.',
  ],
  // Three short, dated lines: what i did, what i built, what i'm building.
  lately: [
    { when: 'this summer', text: 'i was on the founding team at [careerpassport.ai](https://careerpassport.ai), building the ai behind a hiring platform.' },
    { when: 'in november', text: 'i built [prove-it](https://github.com/vasusadariya/flagsmith-prove-it), an agent skill that won its track at toggle wars.' },
    { when: 'right now', text: 'i\'m building [radar](https://github.com/vasusadariya/radar), a small machine that reads startup news so i don\'t have to.' },
  ],
  closing: 'open to sde, backend & ai roles. the fastest way in is a short email.',
  marginNotes: [
    'it proves a change works before it ships it',
    'it never sends anything without asking',
  ],
  road: [
    { year: 'next', title: '?', note: 'open to sde, backend & ai roles.' },
    { year: '2026', title: 'toggle wars', note: 'track winner — an agent skill for safe feature rollouts.' },
    { year: '2026', title: 'careerpassport.ai', note: 'ai engineer intern, founding team. llm pipelines, background jobs, video.' },
    { year: '2025', title: 'qwykli', note: 'software development intern. apis for 1,000+ daily requests.' },
    { year: '2025', title: 'google winter of code', note: 'first place, with helperbuddy.' },
    { year: '2025', title: 'aossie · agora', note: 'open source. 40% fewer re-renders.' },
    { year: '2023', title: 'nit surat', note: 'b.tech, electronics & communication. graduating 2027.' },
  ],
  madeNote: 'the first one won its track at toggle wars',
  proofs: [
    'track winner, toggle wars 2026 · first place, google winter of code · top 8, dotslash 8.0',
    'chief executive (treasurer), cutting edge visionaries — nit surat\'s fintech chapter',
    'joint co-curricular secretary, mindbend',
  ],
  quote: '“The best way to predict the future is to invent it.”',
  quoteBy: '— ALAN KAY',
  signoff: 'written at night, somewhere between logic and art.',
};
