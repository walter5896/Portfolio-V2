import { useState } from "react";
import { projects } from "../data/projects";
import type { ProjectCategory } from "../data/projects";
import ProjectCard from "../components/portfolio/ProjectCard";

const categories: (ProjectCategory | "All projects")[] = ["All projects", "Software Engineering", "Systems & Infrastructure", "UI/UX & Web Development", "AI & Product Research"];

export default function Projects() {
  const [category,setCategory]=useState<ProjectCategory | "All projects">("All projects");
  const visible=projects.filter(p=>category==="All projects"||p.category===category);
  return <main className="folio-shell"><section className="folio-container folio-index">
    <p className="folio-kicker">Walter Blundell / Project archive</p><h1>Work &amp; research.</h1>
    <p className="folio-lead">A collection of software, infrastructure, design and research projects. Each case study documents its own architecture, decisions and outcomes.</p>
    <div className="folio-filter" role="group" aria-label="Filter projects">{categories.map(c=><button type="button" aria-pressed={category===c} key={c} onClick={()=>setCategory(c)}>{c}</button>)}</div>
    <p className="folio-kicker" aria-live="polite">{visible.length} of {projects.length} projects</p><div className="folio-project-grid">{visible.map(p=><ProjectCard key={p.id} project={p}/>)}</div>
  </section></main>;
}
