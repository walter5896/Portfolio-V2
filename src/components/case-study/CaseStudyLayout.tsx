import { useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, BrainCircuit, ChevronDown, Flame, Languages, Layers, Network, Terminal, ArrowRight, Play } from "lucide-react";
import ProjectArtwork from "../portfolio/ProjectArtwork";
import { identityStyle, identities } from "../../data/projectIdentities";
import type { Project } from "../../data/projects";

type StudySection = { id: string; title: string; content: ReactNode };
type StudyMetric = { value: string; label: string };

const chapterLabels: Record<string, Record<string, string>> = {
  "verified-snapshot-recovery": { overview: "Overview", demo: "Demo", architecture: "Architecture", implementation: "Engineering", evidence: "Evidence", reflection: "Reflection" },
  "club-ability": { overview: "Overview", experience: "User Experience", internationalization: "Bilingual System", architecture: "Development", reflection: "Outcome" },
  "infernal-arena": { overview: "Overview", demo: "Gameplay", architecture: "Architecture", gameplay: "Mechanics", implementation: "Engineering", testing: "Testing", reflection: "Reflection" },
  "whitestone-distribution": { overview: "Overview", architecture: "Architecture", inventory: "Inventory", admin: "Administration", engineering: "Engineering", reflection: "Outcome" },
  "localized-ai-infrastructure": { overview: "Overview", architecture: "Infrastructure", governance: "Governance", retrieval: "Retrieval", evaluation: "Evaluation", "next-steps": "Research" },
  "ai-academic-workspace": { overview: "Overview", architecture: "Architecture", handoff: "Continue Fresh", health: "Context Health", evaluation: "Evaluation", next: "Roadmap" },
};

const projectIcons: Record<string, typeof Terminal> = {
  "verified-snapshot-recovery": Terminal,
  "club-ability": Languages,
  "infernal-arena": Flame,
  "whitestone-distribution": Layers,
  "localized-ai-infrastructure": Network,
  "ai-academic-workspace": BrainCircuit,
};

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
        <img src={src} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full" />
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
  const [loadedVideo, setLoadedVideo] = useState<string | null>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const loaded = loadedVideo === videoId;

  useLayoutEffect(() => {
    if (loaded) frameRef.current?.focus({ preventScroll: true });
  }, [loaded]);

  return (
    <div className="space-y-3">
      {loaded ? (
        <iframe ref={frameRef} className="block aspect-video w-full rounded-xl border border-white/10 bg-black" src={`https://www.youtube-nocookie.com/embed/${videoId}`} title={title} allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <button type="button" onClick={() => setLoadedVideo(videoId)} aria-label={`Load video: ${title}`} className="flex aspect-video w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-white/15 bg-slate-950 px-4 text-center text-slate-200 transition-colors hover:border-white/40 hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          <span className="flex size-14 items-center justify-center rounded-full border border-white/30 bg-white/10"><Play size={24} aria-hidden="true" /></span>
          <span className="font-semibold">Load demonstration</span>
          <span className="text-sm text-slate-400">YouTube player loads on request.</span>
        </button>
      )}
      <a className="text-violet-300 underline underline-offset-4 hover:text-white" href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener noreferrer">Watch on YouTube (opens in a new tab)</a>
    </div>
  );
}

export default function CaseStudyLayout({ project, headline, role, period, metrics = [], sections }: Props) {
  const location = useLocation();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const menuRef = useRef<HTMLDetailsElement>(null);
  const hash = location.hash.slice(1);
  const activeIndex = Math.max(0, sections.findIndex(section => section.id === hash));
  const active = sections[activeIndex];
  const theme = identities[project.id];
  const ProjectIcon = projectIcons[project.id] ?? Terminal;
  const shortLabel = (section: StudySection) => chapterLabels[project.id]?.[section.id] ?? section.title;
  const closeMenu = () => { if (menuRef.current) menuRef.current.open = false; };
  const chapterLinks = () => sections.map((section, index) => (
    <Link key={section.id} to={{ hash: `#${section.id}` }}
      aria-current={activeIndex === index ? "location" : undefined}
      className={activeIndex === index ? "active" : ""}
      onClick={closeMenu} title={section.title}>
      {shortLabel(section)}
    </Link>
  ));

  // Chapter hashes select views, rather than scrolling to in-page anchors.
  // Reset after React commits the new chapter and before the browser paints.
  useLayoutEffect(() => {
    if (menuRef.current) menuRef.current.open = false;
    titleRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname, location.hash, location.key]);

  return <div className={`study-shell study-${project.id}`} style={identityStyle(project.id)}>
    <header className="study-context-header">
      <div className="folio-container study-context-inner">
        <div className="study-context-identity">
          <Link to="/projects" className="study-context-back"><ArrowLeft size={16} aria-hidden="true"/><span>Back to Projects</span></Link>
          <Link to={{ pathname: project.path, hash: "" }} className="study-context-brand" aria-label={`${project.title} case study home`} onClick={closeMenu}>
            <span className="study-context-icon"><ProjectIcon size={21} aria-hidden="true"/></span>
            <span className="study-context-name"><strong>{project.title}</strong><small>Case Study</small></span>
          </Link>
        </div>
        <nav className="study-context-tabs" aria-label={`${project.title} chapters`}>{chapterLinks()}</nav>
        <details className="study-context-menu" ref={menuRef} onKeyDown={event => {
          if (event.key === "Escape" && menuRef.current?.open) {
            menuRef.current.open = false;
            menuRef.current.querySelector("summary")?.focus();
          }
        }}>
          <summary><span>Chapter {activeIndex + 1} of {sections.length}: {active ? shortLabel(active) : "Overview"}</span><ChevronDown size={17} aria-hidden="true"/></summary>
          <nav aria-label={`${project.title} chapter menu`}>{chapterLinks()}</nav>
        </details>
      </div>
    </header>
    <main className="folio-container study-container">
      <header className="study-hero">
        <div className="study-hero-copy">
          <p className="study-kicker">{theme?.label} / {project.category} / {project.status}</p>
          <h1 ref={titleRef} tabIndex={-1}>{project.title}</h1><p className="study-headline">{headline}</p><p className="study-description">{project.description}</p>
          <dl className="study-meta"><div><dt>Role</dt><dd>{role}</dd></div><div><dt>Period</dt><dd>{period}</dd></div></dl>
          <div className="folio-tags">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
        </div>
        <ProjectArtwork id={project.id}/>
      </header>
      {metrics.length>0&&<dl className="study-metrics">{metrics.map(metric=><div key={metric.label}><dd>{metric.value}</dd><dt>{metric.label}</dt></div>)}</dl>}
      <div className="study-workspace">
        {active&&<section className="study-chapter" id={`chapter-${active.id}`} aria-labelledby={`${active.id}-heading`}>
          <p className="study-kicker">Chapter {String(activeIndex+1).padStart(2,"0")} / {String(sections.length).padStart(2,"0")}</p>
          <h2 id={`${active.id}-heading`} tabIndex={-1}>{active.title}</h2>
          <div className="study-content space-y-5 leading-relaxed text-slate-300">{active.content}</div>
          <div className="study-pagination">
            {activeIndex>0?<Link to={{hash:`#${sections[activeIndex-1].id}`}}><ArrowLeft size={16} aria-hidden="true"/> <span>{sections[activeIndex-1].title}</span></Link>:<Link to="/projects"><ArrowLeft size={16} aria-hidden="true"/> <span>Project archive</span></Link>}
            {activeIndex<sections.length-1?<Link to={{hash:`#${sections[activeIndex+1].id}`}}><span>{sections[activeIndex+1].title}</span> <ArrowRight size={16} aria-hidden="true"/></Link>:<Link to="/projects"><span>Explore other projects</span> <ArrowRight size={16} aria-hidden="true"/></Link>}
          </div>
        </section>}
      </div>
    </main>
  </div>;
}
