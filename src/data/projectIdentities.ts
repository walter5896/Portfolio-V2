import type { CSSProperties } from "react";

export const identities: Record<string, { color: string; base: string; label: string; mark: string }> = {
  "celestial-comics": { color: "#d2a8ff", base: "#21142e", label: "Publishing / commerce", mark: "CC" },
  "verified-snapshot-recovery": { color: "#8de4b7", base: "#0c211c", label: "Recovery / integrity", mark: "VSR" },
  "club-ability": { color: "#90e4ee", base: "#102d38", label: "Education / inclusion", mark: "CA" },
  "infernal-arena": { color: "#edb77c", base: "#2b1517", label: "Combat / progression", mark: "IA" },
  "whitestone-distribution": { color: "#e1c7a1", base: "#29241f", label: "Inventory / operations", mark: "WD" },
  "localized-ai-infrastructure": { color: "#a9bbff", base: "#151d37", label: "Governance / retrieval", mark: "RAG" },
  "ai-academic-workspace": { color: "#cdb6ff", base: "#201932", label: "Context / continuity", mark: "AW" },
  "weather-app": { color: "#a1d9ff", base: "#142638", label: "API / weather", mark: "WX" },
  "earthmark": { color: "#bdd4ad", base: "#202a23", label: "Architecture / design", mark: "ES" },
  "pivot-point-ai": { color: "#f4ce92", base: "#322719", label: "Research / strategy", mark: "PP" },
};

export function identityStyle(id: string): CSSProperties {
  const theme = identities[id];
  return { "--project-accent": theme?.color ?? "#d0b486", "--project-base": theme?.base ?? "#201b27" } as CSSProperties;
}
