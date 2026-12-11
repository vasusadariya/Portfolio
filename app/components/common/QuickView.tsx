'use client';

import "@fontsource/caveat/500.css";
import { Fragment, useEffect, useRef } from "react";
import { ARCHIVED_PROJECTS, CREDITS, PROFILE, PROJECTS, QUIET, SKILLS } from "@constants";
import { usePortalStore, useQuickViewStore } from "@stores";
import { Project } from "@types";

// "The quiet version" of the portfolio: a grainy night letter with a lone
// figure on the horizon and red-ink notes in the margin.

const INK = '#ece6d8';      // headings, links
const TEXT = '#b9b5ab';     // body
const MUTED = '#8a857b';    // labels
const SOFT = '#9a958a';     // secondary lines
const RED = '#c8603e';      // handwritten notes

const serif = { fontFamily: 'var(--font-soria), Georgia, serif' };
const hand = { fontFamily: '"Caveat", cursive', color: RED };
const label: React.CSSProperties = { fontSize: 11, letterSpacing: '.4em', color: MUTED, textTransform: 'uppercase' };

const grain = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23a)' opacity='.5'/%3E%3C/svg%3E\")";

const linkClass = "underline decoration-dotted underline-offset-[5px] decoration-[rgba(236,230,216,.45)] hover:decoration-solid hover:decoration-[#ece6d8]";

/** Turns "[text](url)" in a line of copy into real links. */
const withLinks = (text: string) =>
  text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return <Fragment key={i}>{part}</Fragment>;
    return (
      <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer" className={linkClass} style={{ color: INK }}>
        {m[1]}
      </a>
    );
  });

const Arrow = ({ flip = false }: { flip?: boolean }) => (
  <svg width="42" height="22" viewBox="0 0 44 22" fill="none" stroke={RED} strokeWidth="1.4" strokeLinecap="round" aria-hidden="true" className="shrink-0">
    {flip
      ? <><path d="M42 18C28 20 14 14 4 6" /><path d="M4 6l7 0M4 6l2 7" /></>
      : <><path d="M42 4C30 2 16 6 4 16" /><path d="M4 16l1-7M4 16l7-1" /></>}
  </svg>
);

// A long, loose, hand-drawn arrow in the left margin: it curls out of the note
// under the project list, climbs the margin and lands on the first project.
// The line stretches with the list (non-scaling stroke keeps it hairline);
// the head is drawn separately so it never distorts.
const LongArrow = () => (
  <div aria-hidden="true" className="pointer-events-none absolute bottom-[18px] top-[30px] -left-[92px] hidden w-[92px] min-[1120px]:block">
    <svg className="h-full w-full overflow-visible" viewBox="0 0 92 1000" preserveAspectRatio="none" fill="none">
      <path
        d="M90 992 C70 1004 30 1000 26 975 C22 950 52 948 50 968 C48 985 18 978 12 940 C2 820 22 640 14 470 C8 330 4 170 26 70 C34 30 58 8 88 6"
        stroke={RED} strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity=".9" />
    </svg>
    <svg className="absolute -right-[6px] -top-[7px] overflow-visible" width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 3 L13 7.5 L4 13" stroke={RED} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-6 8 8)" />
    </svg>
  </div>
);

// Narrow screens: a small curl pointing up at the list instead.
const ShortArrow = () => (
  <svg aria-hidden="true" className="mb-1 shrink-0 min-[1120px]:hidden" width="32" height="50" viewBox="0 0 26 40" fill="none" stroke={RED} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 38 C6 36 4 26 10 20 C16 14 12 6 10 2" />
    <path d="M5 6 L10 1.5 L14 7" />
  </svg>
);

const Star = () => (
  <svg className="absolute -left-[37px] top-[6px]" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
    <path d="M7 0l1.6 5.4L14 7l-5.4 1.6L7 14l-1.6-5.4L0 7l5.4-1.6z" fill={INK} />
  </svg>
);

const projectLinks = (project: Project) => {
  if (project.urls) return project.urls;
  return project.url ? [{ text: 'code', url: project.url }] : [];
};

const MadeRow = ({ project }: { project: Project }) => (
  <li className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t py-5" style={{ borderColor: 'rgba(236,230,216,.1)' }}>
    <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-1">
      <h3 className="m-0 text-[28px] font-normal leading-tight md:text-[30px]" style={{ ...serif, color: INK }}>
        {project.quiet?.title ?? project.title.toLowerCase()}
      </h3>
      <p className="m-0 text-[15px]" style={{ color: SOFT }}>{project.quiet?.line ?? project.subtext}</p>
    </div>
    <div className="flex gap-5">
      {projectLinks(project).map((link) => (
        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
          className={`inline-flex min-h-[44px] items-center whitespace-nowrap text-xs tracking-[.16em] ${linkClass}`}
          style={{ color: INK }}>
          {link.text.toLowerCase()} ↗
        </a>
      ))}
    </div>
  </li>
);

/**
 * Plain HTML version of the whole portfolio. When closed it stays in the page
 * as visually hidden text, so search engines, screen readers and anyone
 * without WebGL still get the content and real links.
 */
const QuickView = () => {
  const isOpen = useQuickViewStore((state) => state.isOpen);
  const setOpen = useQuickViewStore((state) => state.setOpen);
  const isPortalActive = usePortalStore((state) => !!state.activePortalId);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    scrollRef.current?.scrollTo({ top: 0 });
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, setOpen]);

  const featured = PROJECTS.filter((p) => p.quiet).slice(0, 6);
  const older = [...PROJECTS.filter((p) => !featured.includes(p)), ...ARCHIVED_PROJECTS];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className={`fixed left-3 top-3 z-40 rounded-full border border-white/25 bg-black/40 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-white backdrop-blur-md transition hover:bg-white hover:text-black md:left-7 md:top-6 ${isPortalActive || isOpen ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
        style={{ fontFamily: 'var(--font-vercetti), Arial, sans-serif' }}>
        Quick view
      </button>

      <div
        ref={scrollRef}
        role={isOpen ? 'dialog' : undefined}
        aria-modal={isOpen ? true : undefined}
        aria-label={`${PROFILE.name} — the quiet version`}
        className={isOpen ? 'allow-select fixed inset-0 z-[60] overflow-y-auto overflow-x-hidden animate-in' : 'sr-only'}
        style={{
          backgroundColor: '#111214',
          backgroundImage: grain,
          backgroundBlendMode: 'soft-light',
          backgroundSize: '140px',
          color: TEXT,
          fontFamily: 'var(--font-vercetti), system-ui, sans-serif',
          fontSize: 17,
          lineHeight: 1.75,
        }}>
        <div className="mx-auto flex max-w-[940px] flex-col gap-24 px-[22px] pb-24 pt-8 md:gap-[120px]">

          <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[.28em]" style={{ color: MUTED }}>
            <span>{PROFILE.name.toLowerCase()} · the quiet version</span>
            <button ref={closeRef} type="button" onClick={() => setOpen(false)}
              className={`inline-flex min-h-[44px] items-center whitespace-nowrap uppercase tracking-[.28em] ${linkClass}`}
              style={{ color: INK }}>
              back to 3d ↺
            </button>
          </div>

          {/* Hero: a lone figure on the horizon, the headline, a signature in red ink. */}
          <header className="flex flex-col items-center gap-5 text-center">
            <h1 className="sr-only">{PROFILE.name} — {PROFILE.role}</h1>
            <div className="relative h-[110px] w-full max-w-[640px]" aria-hidden="true">
              <div className="absolute inset-x-0 bottom-[14px] border-t" style={{ borderColor: 'rgba(236,230,216,.2)' }} />
              <svg className="absolute bottom-[14px] left-1/2 -translate-x-1/2" width="58" height="88" viewBox="0 0 64 96">
                <path d="M8 96 L20 74 L28 78 L38 66 L48 76 L58 96 Z" fill="#26272a" />
                <path d="M31 66 L30 46 L26 40 L28 26 L33 22 L38 26 L39 40 L36 46 L35 66 Z" fill={INK} />
                <circle cx="33" cy="17" r="5" fill={INK} />
              </svg>
            </div>
            <p className="m-0 leading-[1.02]" style={{ ...serif, color: INK, fontSize: 'clamp(48px, 9vw, 92px)' }}>
              {QUIET.headline[0]}<br />{QUIET.headline[1]}
            </p>
            <p className="m-0 -rotate-[1.5deg] text-[28px] leading-tight" style={hand}>{QUIET.signature}</p>
          </header>

          <section aria-labelledby="qv-road" className="flex flex-col gap-8">
            <h2 id="qv-road" className="m-0 font-normal" style={label}>I · the road</h2>
            <ol className="relative m-0 flex list-none flex-col gap-7 p-0 pl-9">
              <span className="absolute bottom-2.5 left-1.5 top-2.5 border-l border-dashed" style={{ borderColor: 'rgba(236,230,216,.25)' }} aria-hidden="true" />
              {QUIET.road.map((stop) => (
                <li key={`${stop.year}-${stop.title}`} className="relative flex flex-col gap-0.5">
                  <Star />
                  <span className="text-xs uppercase tracking-[.18em]" style={{ color: MUTED }}>{stop.year}</span>
                  <h3 className="m-0 text-[28px] font-normal leading-tight md:text-[30px]" style={{ ...serif, color: INK }}>{stop.title}</h3>
                  <p className="m-0 text-[15px]" style={{ color: SOFT }}>{stop.note}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="qv-hello" className="flex flex-col gap-7">
            <h2 id="qv-hello" className="m-0 font-normal" style={label}>II · hello</h2>
            <div className="flex flex-wrap items-start gap-x-14 gap-y-10">
              <div className="flex max-w-[580px] flex-[999_1_460px] flex-col gap-5">
                {QUIET.letter.map((line) => <p key={line} className="m-0">{withLinks(line)}</p>)}
                <div>
                  <p className="m-0">lately,</p>
                  <ul className="m-0 mt-1 flex list-none flex-col gap-1.5 p-0">
                    {QUIET.lately.map((item) => (
                      <li key={item.when} className="flex gap-3">
                        <span aria-hidden="true" style={{ color: MUTED }}>—</span>
                        <span><span style={{ color: INK }}>{item.when},</span> {withLinks(item.text)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="m-0" style={{ color: INK }}>{QUIET.closing}</p>
              </div>
              {/* Margin notes are hidden on phones, where they fall awkwardly under the letter. */}
              <div className="hidden flex-[1_1_220px] flex-col gap-6 text-[25px] leading-tight md:flex md:pt-[120px]" style={hand}>
                <p className="m-0 flex -rotate-2 items-start gap-2.5"><Arrow /><span>{QUIET.marginNotes[0]}</span></p>
                <p className="m-0 flex rotate-[1.5deg] items-start gap-2.5"><Arrow flip /><span>{QUIET.marginNotes[1]}</span></p>
              </div>
            </div>
          </section>

          <section aria-labelledby="qv-made" className="flex flex-col gap-7">
            <h2 id="qv-made" className="m-0 font-normal" style={label}>III · things i&apos;ve made</h2>
            <div className="flex flex-col">
              <div className="relative flex flex-col">
                <ul className="m-0 list-none p-0">
                  {featured.map((project) => <MadeRow key={project.title} project={project} />)}
                </ul>
                {/* Wide screens: a long hand-drawn arrow swoops up the left margin from the note to prove-it. */}
                <LongArrow />
                <p className="m-0 mt-3 flex -rotate-1 items-end gap-2 self-start text-[25px] leading-tight" style={hand}>
                  <ShortArrow />
                  <span>{QUIET.madeNote}</span>
                </p>
              </div>
              <details className="mt-8">
                <summary className="cursor-pointer text-[11px] uppercase tracking-[.3em] hover:text-white" style={{ color: MUTED }}>
                  older things
                </summary>
                <ul className="m-0 mt-2 list-none p-0">
                  {older.map((project) => <MadeRow key={project.title} project={project} />)}
                </ul>
              </details>
            </div>
          </section>

          <section aria-labelledby="qv-tools" className="flex flex-col gap-5">
            <h2 id="qv-tools" className="m-0 font-normal" style={label}>IV · tools &amp; small proofs</h2>
            <dl className="m-0 grid gap-x-12 gap-y-4 sm:grid-cols-2">
              {SKILLS.map((skill) => (
                <div key={skill.title}>
                  <dt className="text-[22px] leading-tight" style={{ ...serif, color: INK }}>{skill.title.toLowerCase()}</dt>
                  <dd className="m-0 text-[15px]" style={{ color: SOFT }}>{skill.subtext.toLowerCase()}</dd>
                </div>
              ))}
            </dl>
            <p className="m-0 mt-4">
              {QUIET.proofs.map((line, i) => <Fragment key={line}>{i > 0 && <br />}{line}</Fragment>)}
            </p>
          </section>

          <footer className="flex flex-col items-center gap-5 border-t pt-10 text-center" style={{ borderColor: 'rgba(236,230,216,.1)' }}>
            <span style={label}>V</span>
            <p className="m-0 max-w-[700px] leading-[1.2]" style={{ ...serif, color: INK, fontSize: 'clamp(30px, 5vw, 44px)' }}>{QUIET.quote}</p>
            <span className="text-[11px] tracking-[.3em]" style={{ color: MUTED }}>{QUIET.quoteBy}</span>
            <a href={`mailto:${PROFILE.email}`} className={`mt-7 leading-[1.1] ${linkClass}`}
              style={{ ...serif, color: INK, fontSize: 'clamp(32px, 5vw, 48px)' }}>
              write to me →
            </a>
            <div className="flex flex-wrap justify-center gap-7 text-xs uppercase tracking-[.22em]">
              <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[44px] items-center ${linkClass}`} style={{ color: INK }}>resume</a>
              <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[44px] items-center ${linkClass}`} style={{ color: INK }}>github</a>
              <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[44px] items-center ${linkClass}`} style={{ color: INK }}>linkedin</a>
            </div>
            <p className="m-0 text-2xl" style={hand}>{QUIET.signoff}</p>
            <p className="m-0 mt-10 max-w-[620px] text-xs leading-relaxed" style={{ color: '#6f6b63' }}>
              3d models used under creative commons:{' '}
              {CREDITS.map((credit, i) => (
                <Fragment key={credit.url}>
                  {i > 0 && ' · '}
                  <a href={credit.url} target="_blank" rel="noopener noreferrer" className={linkClass} style={{ color: '#8a857b' }}>{credit.title.toLowerCase()}</a>
                  {` by ${credit.author}, ${credit.license}`}
                </Fragment>
              ))}
            </p>
          </footer>
        </div>
      </div>
    </>
  );
};

export default QuickView;
