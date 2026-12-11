import { useState } from "react";
import CaseStudyLayout, { CodeExcerpt } from "../../components/case-study/CaseStudyLayout";
import { projects } from "../../data/projects";

const project = projects.find((p) => p.id === "localized-ai-infrastructure")!;

const workflow = [
  ["01", "Intake & authority", "Identify the source, its owner, relevance and current version."],
  ["02", "Governance review", "Classify privacy and audience, resolve conflicts and obtain human approval."],
  ["03", "Technical preparation", "Clean the source, attach metadata and plan structure-aware chunks."],
  ["04", "Ingest & evaluate", "Record ingestion; test retrieval, answer grounding and access boundaries."],
  ["05", "Activate & maintain", "Activate only eligible sources after testing; review, supersede or remove them as needed."],
];

const retrievalCriteria = [
  ["Correct source ranked first", 2],
  ["Correct source in top three", 1],
  ["Correct section retrieved", 2],
  ["No superseded source treated as active", 2],
  ["Access restrictions respected", 2],
  ["Metadata and source identity correct", 1],
] as const;

const answerCriteria = [
  ["Grounded in retrieved context", 2],
  ["Consistent with approved source", 2],
  ["Complete response", 2],
  ["Source identified clearly", 1],
  ["No unsupported claims", 2],
  ["Uncertainty handled correctly", 1],
] as const;

const scenarios = [
  { name: "Grounded answer", retrieval: [true, true, true, true, true, true], answer: [true, true, true, true, true, true], critical: false, detail: "The current approved source and relevant section are retrieved; the answer is grounded and identifies its source." },
  { name: "Incomplete answer", retrieval: [false, true, true, true, true, true], answer: [true, true, false, false, true, true], critical: false, detail: "The correct source is ranked second or third, and the answer is incomplete and lacks a source reference." },
  { name: "Restricted source exposed", retrieval: [true, true, true, true, false, true], answer: [true, true, true, true, true, true], critical: true, detail: "The answer may be accurate, but a restricted source was exposed. This automatically fails the proposed rubric." },
] as const;

function EvaluationDemo() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const scenario = scenarios[scenarioIndex];
  const retrieval = retrievalCriteria.reduce((sum, [, points], i) => sum + (scenario.retrieval[i] ? points : 0), 0);
  const answer = answerCriteria.reduce((sum, [, points], i) => sum + (scenario.answer[i] ? points : 0), 0);
  const total = retrieval + answer;
  const result = scenario.critical ? "Automatic fail" : total >= 17 ? "Pass" : total >= 13 ? "Pass with revisions" : "Fail";
  return (
    <div className="space-y-5 rounded-2xl border border-indigo-400/25 bg-slate-950/60 p-5 sm:p-7">
      <div>
        <h3 className="text-xl font-semibold text-white">Explore the proposed scoring rubric</h3>
        <p className="mt-2 text-sm text-slate-400">Select a fictional evaluation result. This is a portfolio simulation, not a live RAG service or measured research result.</p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Example evaluation scenario">
        {scenarios.map((item, index) => (
          <button key={item.name} type="button" aria-pressed={scenarioIndex === index} onClick={() => setScenarioIndex(index)} className={`rounded-lg border px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-indigo-300 ${scenarioIndex === index ? "border-indigo-300 bg-indigo-400/20 text-white" : "border-white/10 text-slate-300 hover:bg-white/10"}`}>{item.name}</button>
        ))}
      </div>
      <p className="text-sm">{scenario.detail}</p>
      <div className="grid gap-4 md:grid-cols-2">
        {[{ title: "Retrieval", score: retrieval, criteria: retrievalCriteria, checks: scenario.retrieval }, { title: "Answer", score: answer, criteria: answerCriteria, checks: scenario.answer }].map((group) => (
          <div key={group.title} className="rounded-xl border border-white/10 p-4">
            <div className="flex items-center justify-between gap-3"><h4 className="font-semibold text-white">{group.title}</h4><span className="font-mono text-indigo-200">{group.score}/10</span></div>
            <progress className="mt-3 h-2 w-full accent-indigo-400" value={group.score} max={10} aria-label={`${group.title} score`} />
            <ul className="mt-4 space-y-2 text-sm">{group.criteria.map(([label, points], i) => <li key={label} className="flex justify-between gap-3"><span>{label}</span><span className="shrink-0 font-mono">{group.checks[i] ? points : 0}/{points}</span></li>)}</ul>
          </div>
        ))}
      </div>
      <div aria-live="polite" className="rounded-xl border border-white/10 bg-white/5 p-4">
        <p className="text-sm text-slate-400">Combined score: {total}/20</p>
        <p className={`mt-1 text-xl font-bold ${result === "Pass" ? "text-emerald-300" : result === "Pass with revisions" ? "text-amber-300" : "text-rose-300"}`}>{result}</p>
        <p className="mt-2 text-sm">A numerical score cannot override a critical failure: restricted-data exposure, invented policy or superseded content presented as current.</p>
      </div>
    </div>
  );
}

const exampleMetadata = `# Illustrative metadata subset — fictional source
title: "Example course rubric"
document_id: "example-rubric-v3"
document_type: "rubric"
content_tier: 1
version: "3"
status: "active"
access_level: "student"
owner: "Example course owner"
supersedes: "example-rubric-v2"`;

export default function LocalizedAIInfrastructure() {
  return (
    <CaseStudyLayout
      project={project}
      headline="Designing the governance and evaluation layer for trustworthy academic RAG"
      role="Research contributor · Author of RAG governance and evaluation plan"
      period="2026 · Draft v0.2"
      metrics={[{ value: "2", label: "Proposed evaluation tracks" }, { value: "20–30", label: "Planned baseline questions" }, { value: "90%", label: "Target direct-fact top-three retrieval" }]}
      sections={[
        { id: "overview", title: "Research context & contribution", content: <><p>I authored the RAG Curation Governance and Evaluation Plan (draft v0.2) for a localized academic AI infrastructure research initiative. My focus was the information lifecycle: how curriculum sources become trusted, retrievable knowledge and how the resulting answers are evaluated before broader use.</p><p>Retrieval-augmented generation (RAG) supplies relevant external information to a model when answering a question. Retrieving a document is not enough if the document is outdated, unauthorized or incorrect. The plan therefore connects technical retrieval to human review, ownership, versioning and repeatable quality checks.</p><p className="rounded-xl border border-indigo-400/20 bg-indigo-400/5 p-4 text-sm">Research and planning contribution, not a completed institutional deployment. This public summary excludes internal configuration and institutional records. All figures below are proposed criteria, not achieved performance.</p></> },
        { id: "architecture", title: "Proposed system boundaries", content: <><p>The design separates a private administrative lane from a shared, read-oriented curriculum service. Administrative tools and credentials remain outside the shared service. The shared lane is intended to expose only approved curriculum information through narrowly scoped tools.</p><div className="grid gap-4 md:grid-cols-2"><div className="rounded-xl border border-white/10 bg-slate-950/50 p-5"><h3 className="font-semibold text-white">Private administrative lane</h3><p className="mt-2 text-sm">Restricted administration and local tools. No general filesystem access, private records or administrative credentials exposed to shared users.</p></div><div className="rounded-xl border border-indigo-400/25 bg-indigo-400/5 p-5"><h3 className="font-semibold text-white">Shared curriculum lane</h3><p className="mt-2 text-sm">Approved documents, read-oriented retrieval tools, authentication and audience-aware filtering. Initial evaluation uses approved material and synthetic scenarios.</p></div></div><p>The plan allows direct approved-file retrieval before semantic retrieval through a proposed LanceDB vector store. The same governance rules apply to both approaches; a change of retrieval technology should not change which sources are trusted or accessible.</p></> },
        { id: "governance", title: "Source governance & lifecycle", content: <><p>Every active source should have an owner, review, approval, current version, access classification and retrieval evidence. Draft, restricted, superseded and archived sources are not automatically eligible for normal student-facing retrieval.</p><ol className="space-y-3">{workflow.map(([number, title, detail]) => <li key={number} className="flex gap-4 rounded-xl border border-white/10 bg-slate-950/50 p-4"><span className="font-mono text-indigo-300">{number}</span><div><h3 className="font-semibold text-white">{title}</h3><p className="mt-1 text-sm">{detail}</p></div></li>)}</ol><p>The proposed first source set spans six document types: syllabus, rubric, assignment sheet, program learning outcomes, design standards and glossary. A small baseline helps validate the workflow before expanding the corpus.</p></> },
        { id: "retrieval", title: "Metadata & retrieval engineering", content: <><p>The plan defines structured document metadata and inherited chunk metadata so retrieval can distinguish approved active versions, audience restrictions and source sections. It favors structure-aware chunking over arbitrary splits, with approximately 300–600 tokens as a starting point rather than a fixed rule.</p><CodeExcerpt label="Illustrative YAML metadata subset (synthetic example, not a complete record)" code={exampleMetadata}/><p>For a rubric, for example, each criterion can form a coherent chunk with its heading and source identity. This supports section-level references, filtering and diagnosis of retrieval errors. Access rules must be enforced by the service, not left to the language model's discretion.</p></> },
        { id: "evaluation", title: "Two-track evaluation framework", content: <><div className="grid gap-4 md:grid-cols-2"><div className="rounded-xl border border-white/10 p-5"><h3 className="font-semibold text-white">Track A · Integration</h3><p className="mt-2 text-sm">Evaluate authorized access, authentication, isolation, reliability after restart and operational behavior. Passing this track does not prove that retrieved information is correct.</p></div><div className="rounded-xl border border-white/10 p-5"><h3 className="font-semibold text-white">Track B · RAG quality</h3><p className="mt-2 text-sm">Evaluate correct active sources, relevant sections, grounded answers, source identification, uncertainty, access restrictions and regression after updates.</p></div></div><p>The proposed evaluation set contains 20–30 questions, including direct facts, cross-document questions, conflicting or outdated sources, missing information and access-control tests. The initial exit target is at least 90% correct active sources in the top three for direct-fact questions.</p><p>Individual examples are scored separately for retrieval and answer quality, each out of ten. The proposed passing range is 17–20 without a critical failure; 13–16 requires revisions and 0–12 fails. Both evaluation tracks and appropriate review must pass before broader testing.</p><EvaluationDemo /></> },
        { id: "next-steps", title: "Limitations & next steps", content: <><p>The documented deliverable is a governance and evaluation plan, not evidence of production performance. Source approvals, governance roles, retrieval implementation and baseline results require further validation. The initial scope is research-team testing, not a student rollout.</p><p>Next steps are to confirm governance responsibilities, select and approve the six initial sources, validate the integration boundary, run the baseline evaluation, log and remediate failures, and obtain appropriate approval before a controlled pilot. Model and embedding choices, operating thresholds and access classifications remain open design decisions.</p><p className="text-sm text-slate-400">Basis: RAG Curation Governance and Evaluation Plan, draft v0.2, authored by Walter Blundell. Public-facing summary; illustrative scenarios are newly constructed for this portfolio.</p></> },
      ]}
    />
  );
}
