import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../../data/projects";

type StudySection = { id: string; title: string; content: ReactNode };
type StudyMetric = { value: string; label: string };

type Props = {
  project: Project;
  headline: string;
  role: string;
  period: string;
  metrics?: StudyMetric[];
  sections: StudySection[];
};

export function EvidenceImage({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
      <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${alt}`}>
        <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" />
      </a>
      <figcaption className="px-4 py-3 text-sm text-slate-300">{caption}</figcaption>
    </figure>
  );
}

export function CodeExcerpt({ label, code }: { label: string; code: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
      <div className="border-b border-white/10 px-4 py-3 text-sm font-medium text-slate-300">{label}</div>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed text-emerald-200"><code>{code}</code></pre>
    </div>
  );
}

export function DemoVideo({ videoId, title }: { videoId: string; title: string }) {
  return (
    <div className="space-y-3">
      <iframe className="aspect-video w-full rounded-xl border border-white/10 bg-black" src={`https://www.youtube-nocookie.com/embed/${videoId}`} title={title} loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      <a className="text-violet-300 underline underline-offset-4 hover:text-white" href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener noreferrer">Watch on YouTube (opens in a new tab)</a>
    </div>
  );
}

export default function CaseStudyLayout({ project, headline, role, period, metrics = [], sections }: Props) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-20">
        <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-white">← All projects</Link>
        <header className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/5">
          <div className={`h-1.5 bg-gradient-to-r ${project.accent}`} />
          <div className="p-6 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-violet-300">{project.category} · {project.status}</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-6xl">{project.title}</h1>
            <p className="mt-4 text-xl text-slate-200">{headline}</p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">{project.description}</p>
            <dl className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
              <div><dt className="text-xs uppercase tracking-widest text-slate-400">Role</dt><dd className="mt-1 font-medium">{role}</dd></div>
              <div><dt className="text-xs uppercase tracking-widest text-slate-400">Period</dt><dd className="mt-1 font-medium">{period}</dd></div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-2">{project.tags.map(tag => <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200">{tag}</span>)}</div>
          </div>
        </header>
        {metrics.length > 0 && <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{metrics.map(metric => <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/5 p-5"><dt className="text-sm text-slate-400">{metric.label}</dt><dd className="mt-2 text-3xl font-bold text-white">{metric.value}</dd></div>)}</dl>}
        <nav aria-label="Case study sections" className="mt-10 flex flex-wrap gap-2 border-y border-white/10 py-4">{sections.map(section => <a key={section.id} href={`#${section.id}`} className="rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-violet-300">{section.title}</a>)}</nav>
        <div className="mt-10 space-y-8">
          {sections.map(section => <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-24 rounded-3xl border border-white/10 bg-white/[0.035] p-6 sm:p-9"><h2 id={`${section.id}-heading`} className="mb-5 text-2xl font-bold sm:text-3xl">{section.title}</h2><div className="space-y-5 leading-relaxed text-slate-300">{section.content}</div></section>)}
        </div>
        <Link to="/projects" className="mt-10 inline-block rounded-xl bg-white px-5 py-3 font-semibold text-slate-950 hover:bg-violet-100">← Explore more projects</Link>
      </div>
    </main>
  );
}
