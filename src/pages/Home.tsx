import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { AlchemyMark } from "../components/portfolio/ProjectArtwork";
import ProjectCard from "../components/portfolio/ProjectCard";

const selected = ["celestial-comics", "verified-snapshot-recovery", "infernal-arena", "club-ability"];
const disciplines = [
  { n: "01", title: "Software engineering", detail: "Full-stack applications, modular Python, relational data and payment workflows." },
  { n: "02", title: "Systems & infrastructure", detail: "Linux automation, integrity-aware backups, recovery tooling and deployment." },
  { n: "03", title: "Human-centered development", detail: "Responsive interfaces, accessibility, bilingual experiences and thoughtful interaction." },
  { n: "04", title: "Applied AI research", detail: "Governance, retrieval evaluation, context engineering and persistent workspace design." },
];

export default function Home() {
  return <main className="folio-shell">
    <section className="folio-container folio-hero">
      <div>
        <p className="folio-kicker">Walter Blundell / Developer portfolio</p>
        <h1>Engineering <em>with intent.</em></h1>
        <p className="folio-lead">I build software where reliable systems, thoughtful design and practical problem-solving meet.</p>
        <p className="folio-muted">Utah Valley University student and freelance developer, pursuing software engineering, systems architecture and applied AI. My work spans delivered commercial applications, Linux tooling, and independent research.</p>
        <div className="folio-actions"><Link className="folio-button" to="/projects">Explore my work <ArrowRight size={16} aria-hidden="true"/></Link><Link className="folio-button folio-button-alt" to="/about">About me</Link><a className="folio-button folio-button-alt" href="/Walter-Blundell-Resume.pdf" target="_blank" rel="noopener noreferrer">View resume (PDF) <ArrowUpRight size={16} aria-hidden="true"/></a><a className="folio-text-link" href="https://github.com/walter5896" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true"/></a></div>
      </div>
      <div className="folio-emblem"><span className="folio-kicker">An engineering philosophy</span><AlchemyMark className="folio-mark"/><p className="folio-emblem-name">The Technological Alchemist</p><span className="folio-emblem-caption">Observe · Deconstruct · Refine · Build</span></div>
    </section>
    <section className="folio-container folio-section"><div className="folio-section-heading"><div><p className="folio-kicker">01 / Selected work</p><h2>Built, tested, documented.</h2></div><Link className="folio-text-link" to="/projects">All {projects.length} case studies <ArrowRight size={16} aria-hidden="true"/></Link></div><div className="folio-project-grid">{selected.map(id=>{const project=projects.find(p=>p.id===id); return project ? <ProjectCard key={id} project={project} wide={id==="celestial-comics"}/> : null;})}</div></section>
    <section className="folio-container folio-section"><div className="folio-section-heading"><div><p className="folio-kicker">02 / Disciplines</p><h2>From interface to infrastructure.</h2></div></div><div className="folio-disciplines">{disciplines.map(d=><article key={d.n}><span className="folio-kicker">{d.n}</span><h3>{d.title}</h3><p>{d.detail}</p></article>)}</div></section>
    <section className="folio-container folio-section folio-cta"><p className="folio-kicker">03 / Next chapter</p><h2>Let's build something meaningful.</h2><p className="folio-muted">I'm interested in software engineering internships, systems-oriented development and collaborative research.</p><div className="folio-actions"><Link to="/contact" className="folio-button">Get in touch <ArrowRight size={16} aria-hidden="true"/></Link><Link to="/about" className="folio-button folio-button-alt">Professional background</Link></div></section>
  </main>;
}
