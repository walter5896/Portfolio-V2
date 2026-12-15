import { useEffect } from "react";
import { matchPath, useLocation } from "react-router-dom";
import { projects } from "../../data/projects";

const productionOrigin = "https://walterblundellsportfolio.netlify.app";
const canonicalPaths = [
  "/", "/projects", "/about", "/contact",
  ...projects.map(project => project.path),
  ...["architecture", "tech-stack", "improvements", "challenges", "handoff"]
    .map(chapter => `/projects/celestial-comics/${chapter}`),
];

export default function RouteCanonical() {
  const { pathname } = useLocation();

  useEffect(() => {
    const canonicalPath = canonicalPaths.find(path =>
      matchPath({ path, end: true }, pathname)
    );
    // Unknown routes should not advertise a canonical URL.
    if (!canonicalPath) return;

    const link = document.createElement("link");
    link.rel = "canonical";
    link.href = `${productionOrigin}${canonicalPath}`;
    document.head.appendChild(link);
    return () => link.remove();
  }, [pathname]);

  return null;
}
