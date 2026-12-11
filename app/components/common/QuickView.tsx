'use client';

import { useEffect, useRef } from "react";
import {
  ACHIEVEMENTS,
  ARCHIVED_PROJECTS,
  CREDITS,
  EDUCATION,
  EXPERIENCE,
  LEADERSHIP,
  PROFILE,
  PROJECTS,
  SKILLS,
} from "@constants";
import { usePortalStore, useQuickViewStore } from "@stores";
import { Project } from "@types";

const serif = { fontFamily: 'var(--font-soria)' };
const sans = { fontFamily: 'var(--font-vercetti), Arial, sans-serif' };

const linkClass = "underline decoration-white/30 underline-offset-4 transition hover:decoration-white";

const Section = ({ id, title, children }: { id: string, title: string, children: React.ReactNode }) => (
  <section aria-labelledby={id} className="border-t border-white/10 py-8">
    <h2 id={id} className="mb-5 text-xs uppercase tracking-[0.25em] text-white/50" style={sans}>{title}</h2>
    {children}
  </section>
);

const ProjectItem = ({ project }: { project: Project }) => {
  const links = project.urls ?? (project.url ? [{ text: 'GitHub', url: project.url }] : []);

  return (
    <li className="py-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-xl text-white" style={serif}>{project.title}</h3>
        <span className="text-xs uppercase tracking-widest text-white/40">{project.date}</span>
      </div>
      {project.badge && (
        <p className="mt-1 text-xs uppercase tracking-widest text-amber-200/80">{project.badge}</p>
      )}
      <p className="mt-2 text-sm leading-relaxed text-white/70">{project.subtext}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {project.stack?.map((tech) => (
          <span key={tech} className="rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] text-white/60">{tech}</span>
        ))}
        {links.map((link) => (
          <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
            className={`ml-1 text-sm text-white ${linkClass}`}>
            {link.text} ↗
          </a>
        ))}
      </div>
    </li>
  );
};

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

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, setOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className={`fixed left-3 top-3 z-40 rounded-full border border-white/25 bg-black/40 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-white backdrop-blur-md transition hover:bg-white hover:text-black md:left-7 md:top-6 ${isPortalActive || isOpen ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
        style={sans}>
        Quick view
      </button>

      <div
        role={isOpen ? 'dialog' : undefined}
        aria-modal={isOpen ? true : undefined}
        aria-label={`${PROFILE.name} — ${PROFILE.role}`}
        className={isOpen
          ? 'allow-select fixed inset-0 z-[60] overflow-y-auto bg-[#0b0b0b]/95 text-white backdrop-blur-sm animate-in'
          : 'sr-only'}
        style={sans}>
        <div className="mx-auto max-w-3xl px-6 pb-16 pt-6 md:px-10">
          {isOpen && (
            <div className="sticky top-0 z-10 -mx-2 flex justify-end bg-gradient-to-b from-[#0b0b0b] to-transparent px-2 pb-4 pt-2">
              <button ref={closeRef} type="button" onClick={() => setOpen(false)}
                className="rounded-full border border-white/25 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-black">
                Back to 3D ✕
              </button>
            </div>
          )}

          <header className="pb-8">
            <h1 className="text-4xl leading-tight md:text-6xl" style={serif}>{PROFILE.name}</h1>
            <p className="mt-2 text-lg text-white/80 md:text-xl">{PROFILE.role}</p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/65 md:text-base">{PROFILE.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer"
                className="rounded-full bg-white px-5 py-2 font-medium text-black transition hover:bg-white/80">
                Resume (PDF)
              </a>
              <a href={`mailto:${PROFILE.email}`}
                className="rounded-full border border-white/25 px-5 py-2 transition hover:bg-white/10">
                {PROFILE.email}
              </a>
              <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer"
                className="rounded-full border border-white/25 px-5 py-2 transition hover:bg-white/10">
                LinkedIn ↗
              </a>
              <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer"
                className="rounded-full border border-white/25 px-5 py-2 transition hover:bg-white/10">
                GitHub ↗
              </a>
            </div>
          </header>

          <Section id="qv-experience" title="Experience">
            <ul className="space-y-6">
              {EXPERIENCE.map((item) => (
                <li key={item.org}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-xl" style={serif}>{item.org}</h3>
                    <span className="text-xs uppercase tracking-widest text-white/40">{item.period}</span>
                  </div>
                  <p className="text-sm text-white/80">{item.role}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-white/65">
                    {item.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="qv-projects" title="Projects">
            <ul className="divide-y divide-white/5">
              {PROJECTS.map((project) => <ProjectItem key={project.title} project={project} />)}
            </ul>
            <details className="mt-4">
              <summary className="cursor-pointer text-xs uppercase tracking-widest text-white/50 hover:text-white">
                Earlier projects
              </summary>
              <ul className="divide-y divide-white/5">
                {ARCHIVED_PROJECTS.map((project) => <ProjectItem key={project.title} project={project} />)}
              </ul>
            </details>
          </Section>

          <Section id="qv-skills" title="Skills">
            <dl className="grid gap-4 sm:grid-cols-2">
              {SKILLS.map((skill) => (
                <div key={skill.title}>
                  <dt className="text-lg" style={serif}>{skill.title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-white/65">{skill.subtext}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="qv-education" title="Education, leadership & awards">
            <ul className="space-y-2 text-sm text-white/75">
              {EDUCATION.map((item) => (
                <li key={item.org}><span className="text-white">{item.org}</span> — {item.role} ({item.period})</li>
              ))}
              {LEADERSHIP.map((item) => <li key={item}>{item}</li>)}
              {ACHIEVEMENTS.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Section>

          <footer className="border-t border-white/10 pt-6 text-xs leading-relaxed text-white/40">
            <p className="mb-2">3D models used under Creative Commons:</p>
            <ul className="space-y-1">
              {CREDITS.map((credit) => (
                <li key={credit.url}>
                  <a href={credit.url} target="_blank" rel="noopener noreferrer" className={linkClass}>{credit.title}</a>
                  {' '}by {credit.author}, {credit.license}
                </li>
              ))}
            </ul>
          </footer>
        </div>
      </div>
    </>
  );
};

export default QuickView;
