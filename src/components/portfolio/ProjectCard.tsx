import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../../data/projects";
import ProjectArtwork from "./ProjectArtwork";
import { identityStyle } from "../../data/projectIdentities";

export default function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  return <article className={`folio-project${wide ? " folio-project-wide" : ""}`} style={identityStyle(project.id)}>
    <Link to={project.path} className="folio-project-link">
      <ProjectArtwork id={project.id}/>
      <div className="folio-project-copy">
        <div className="folio-meta"><span>{project.category}</span><span>{project.status}</span></div>
        <h3>{project.title}</h3><p>{project.description}</p>
        <div className="folio-tags">{project.tags.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div>
        <span className="folio-read">Explore case study <ArrowRight size={16} aria-hidden="true"/></span>
      </div>
    </Link>
  </article>;
}
