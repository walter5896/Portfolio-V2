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

export function AlchemyMark({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 240 240" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth=".7" opacity=".45"><circle cx="120" cy="120" r="106" strokeDasharray="1 5"/><circle cx="120" cy="120" r="96"/><path d="M120 3v234M3 120h234M37 37l166 166M203 37L37 203"/><circle cx="120" cy="120" r="64"/></g>
    <g stroke="currentColor" strokeWidth="1.6"><path d="M120 28 212 186H28Z M120 212 28 54h184Z"/><rect x="79" y="79" width="82" height="82" transform="rotate(45 120 120)"/><circle cx="120" cy="120" r="26"/><path d="M120 94v52M94 120h52"/></g>
    <g fill="currentColor">{[[120,28],[212,186],[28,186],[120,212],[28,54],[212,54],[120,120]].map(([x,y])=><circle key={`${x}-${y}`} cx={x} cy={y} r="3"/>)}</g>
  </svg>;
}

export default function ProjectArtwork({ id }: { id: string }) {
  const theme = identities[id];
  return <div className={`project-art art-${id}`} style={identityStyle(id)} aria-hidden="true">
    <svg viewBox="0 0 360 200" fill="none" stroke="currentColor" strokeWidth="1.3" className="project-drawing">
      {id === "verified-snapshot-recovery" ? <><rect x="36" y="24" width="288" height="146" rx="7"/><path d="M36 48h288"/><circle cx="50" cy="36" r="2"/><circle cx="60" cy="36" r="2"/><circle cx="70" cy="36" r="2"/><g fontFamily="monospace" fontSize="11" stroke="none" fill="currentColor"><text x="53" y="68">snapshot verification</text><text x="53" y="85">snapshot history</text><text x="53" y="153">SHA-256 / integrity</text></g>{Array.from({length:10},(_,i)=><rect key={i} x={53+i*25} y={101} width="20" height="28" rx="2" fill="currentColor" fillOpacity={.12+i*.045}/>)}<path d="m265 145 7 7 14-16" strokeWidth="2"/></> :
      id === "club-ability" ? <><rect x="43" y="26" width="274" height="148" rx="8"/><path d="M43 53h274M62 39h58"/><rect x="230" y="33" width="33" height="13" rx="6"/><rect x="268" y="33" width="33" height="13" rx="6" fill="currentColor" fillOpacity=".3"/><g fill="currentColor" stroke="none" fontSize="9" fontFamily="monospace"><text x="238" y="43">EN</text><text x="276" y="43">ES</text></g><path d="M63 74h105M63 84h82M63 101h92" strokeWidth="3"/><circle cx="250" cy="87" r="28" fill="currentColor" fillOpacity=".12"/><path d="M222 87h56M250 59c-20 17-20 39 0 56M250 59c20 17 20 39 0 56"/>{[0,1,2].map(i=><rect key={i} x={63+i*80} y="125" width="72" height="30" rx="5" fill="currentColor" fillOpacity=".13"/>)}</> :
      id === "infernal-arena" ? <><circle cx="180" cy="100" r="74" strokeDasharray="2 5"/><circle cx="180" cy="100" r="61"/><path d="M180 22 245 139H115Z M180 178 115 61h130Z" opacity=".5"/><path d="M180 37c-27 39 16 52-13 75-7-14-16-16-19-25-24 40 5 67 32 67 40 0 59-40 27-76 3 22-13 29-17 23 17-24-10-40-10-64Z" fill="currentColor" fillOpacity=".15" strokeWidth="2"/><path d="M37 164h77M246 164h77"/>{[0,1,2,3].map(i=><rect key={i} x={42+i*20} y="148" width="15" height="8" fill="currentColor" fillOpacity={.25+i*.2}/>)}</> :
      id === "whitestone-distribution" ? <>{[0,1,2].map(i=><g key={i} transform={`translate(${49+i*91} ${27+i*8})`}><rect width="80" height="133" rx="3" fill="currentColor" fillOpacity={.08+i*.035}/><path d="M0 36 22 31 41 58 61 47 80 75M0 62 20 53 40 80 60 68 80 91M0 109 21 86 41 112 60 102 80 123" opacity=".65"/><path d="M11 119h25" strokeWidth="3"/></g>)}<path d="M38 176h284" strokeDasharray="3 4"/></> :
      id === "localized-ai-infrastructure" ? <><rect x="38" y="25" width="115" height="64" rx="5"/><rect x="207" y="25" width="115" height="64" rx="5"/><path d="M180 17v92" strokeDasharray="4 4"/><path d="M265 89v26H180v18"/><rect x="112" y="133" width="136" height="44" rx="5" fill="currentColor" fillOpacity=".14"/><g fill="currentColor" stroke="none" fontSize="10" fontFamily="monospace" textAnchor="middle"><text x="95" y="51">PRIVATE</text><text x="95" y="66">ADMIN</text><text x="265" y="51">APPROVED</text><text x="265" y="66">SOURCES</text><text x="180" y="151">GOVERNED</text><text x="180" y="165">RETRIEVAL</text></g><path d="m175 128 5 5 5-5"/></> :
      id === "ai-academic-workspace" ? <><rect x="28" y="25" width="116" height="150" rx="6"/><rect x="216" y="25" width="116" height="150" rx="6"/><path d="M28 48h116M216 48h116"/><g fill="currentColor" stroke="none" fontSize="10" fontFamily="monospace"><text x="41" y="40">CONTEXT</text><text x="229" y="40">FRESH SESSION</text></g>{[0,1,2,3,4].map(i=><g key={i}><rect x="39" y={59+i*20} width="94" height="14" rx="3" opacity={i<3?1:.3}/><path d={`M47 ${66+i*20}h64`} opacity={i<3?.8:.25}/>{i<3&&<rect x="227" y={59+i*20} width="94" height="14" rx="3" fill="currentColor" fillOpacity=".16"/>}</g>)}<path d="M151 95h57m-11-10 11 10-11 10" strokeWidth="2"/><circle cx="180" cy="95" r="25" strokeDasharray="2 5"/></> :
      id === "celestial-comics" ? <><rect x="48" y="24" width="264" height="152" rx="5"/><path d="M48 54h264M148 54v122M148 110h164"/><circle cx="99" cy="105" r="29"/><path d="m82 111 17-40 17 40-17 16Z" fill="currentColor" fillOpacity=".2"/><path d="M168 75h110M168 86h78M168 129h121M168 142h94" strokeWidth="3"/></> :
      id === "weather-app" ? <><circle cx="135" cy="75" r="31"/><path d="M135 26v13m0 72v13M86 75H73m124 0h-13M100 40l-10-10m80 80 10 10"/><path d="M105 145c-20-31 3-51 24-46 9-40 62-37 72 1 42-12 58 48 17 48H105Z" fill="currentColor" fillOpacity=".13"/><path d="M130 163h25m17 0h25m17 0h25"/></> :
      id === "earthmark" ? <><path d="M49 164 49 78 143 30 310 88v76H49Zm0-86 94 48 167-38M143 30v134M200 118v46M249 102v62M83 95v69M111 110v54"/><path d="M33 174h293"/><path d="m49 78 94-48 167 58-167 38Z" fill="currentColor" fillOpacity=".14"/></> : <><rect x="45" y="36" width="270" height="128" rx="7"/><path d="M65 143h231M65 56v87M82 120l50-27 49 13 49-39 60-12"/><g fill="currentColor">{[[82,120],[132,93],[181,106],[230,67],[290,55]].map(([x,y])=><circle key={x} cx={x} cy={y} r="4"/>)}</g></>}
    </svg><div className="project-art-label"><span>{theme?.mark}</span><span>{theme?.label}</span></div>
  </div>;
}
