import { ArrowDown } from "lucide-react";
import { useState } from "react";
import CaseStudyLayout from "../../components/case-study/CaseStudyLayout";
import { projects } from "../../data/projects";

const project = projects.find((p) => p.id === "ai-academic-workspace")!;

const layers = [
  ["Source material", "Original documents, instructions and code remain distinct from derived memory."],
  ["Persistent Workspace Memory", "Durable requirements, decisions, constraints and current project state."],
  ["Conversation history", "Raw dialogue, including resolved questions and superseded approaches."],
  ["Handoff Context", "Temporary, task-specific continuity reviewed before starting a new conversation."],
];

const conditions = [
  ["A · Raw conversation", "Available original message history at the selected checkpoint."],
  ["B · Basic summary", "A fresh conversation initialized with a conventional prose summary."],
  ["C · Structured workspace", "A fresh conversation supplied with persistent memory and a reviewed temporary handoff."],
];

const sample = [
  { id: "requirement", label: "Current requirement", text: "The application must support local and hosted model providers.", keep: true },
  { id: "decision", label: "Current architecture", text: "Use FastAPI for the backend and SQLite for persistent state.", keep: true },
  { id: "task", label: "Unresolved task", text: "Define a test for preserving project decisions after a handoff.", keep: true },
  { id: "obsolete", label: "Superseded approach", text: "An earlier proposal used a Node.js backend.", keep: false },
  { id: "chatter", label: "Resolved conversation", text: "A previous discussion compared editor color themes.", keep: false },
];

function HandoffDemo() {
  const [selected, setSelected] = useState<string[]>(sample.filter(item => item.keep).map(item => item.id));
  const [draft, setDraft] = useState<string[] | null>(null);
  const toggle = (id: string) => {
    setSelected(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]);
    setDraft(null);
  };
  return (
    <div className="space-y-5 rounded-2xl border border-violet-400/30 bg-slate-950/70 p-5 sm:p-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-violet-300">Interactive concept demonstration</p>
        <h3 className="mt-2 text-xl font-semibold text-white">Continue Fresh · Review a handoff</h3>
        <p className="mt-2 text-sm">Choose which illustrative records should accompany a new conversation. This is a deterministic portfolio simulation, not an AI model or a persistent memory implementation.</p>
      </div>
      <fieldset className="space-y-3">
        <legend className="mb-2 font-medium text-white">Candidate context records</legend>
        {sample.map(item => (
          <label key={item.id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
            <input type="checkbox" checked={selected.includes(item.id)} onChange={() => toggle(item.id)} className="mt-1 h-4 w-4 shrink-0 accent-violet-500" />
            <span><span className="block text-sm font-semibold text-white">{item.label}</span><span className="block text-sm text-slate-300">{item.text}</span></span>
          </label>
        ))}
      </fieldset>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setDraft([...selected])} className="rounded-xl bg-violet-200 px-4 py-2 font-semibold text-slate-950 hover:bg-white focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-violet-300">Preview reviewed handoff</button>
        <button type="button" onClick={() => { setSelected(sample.filter(item => item.keep).map(item => item.id)); setDraft(null); }} className="rounded-xl border border-white/20 px-4 py-2 text-sm hover:bg-white/10">Reset</button>
        <span className="text-sm text-slate-400">{selected.length} of {sample.length} records selected</span>
      </div>
      <div aria-live="polite" className="rounded-xl border border-white/10 bg-black/30 p-4">
        {draft === null ? <p className="text-sm text-slate-400">Review the selections and preview the resulting handoff.</p> : <>
          <h4 className="font-semibold text-white">Proposed handoff · {draft.length} records</h4>
          {draft.length === 0 ? <p className="mt-2 text-sm">No context selected. A fresh conversation would receive none of these sample records.</p> : <ul className="mt-3 space-y-2 text-sm">{sample.filter(item => draft.includes(item.id)).map(item => <li key={item.id}><strong className="text-violet-200">{item.label}:</strong> {item.text}</li>)}</ul>}
        </>}
      </div>
      <p className="text-xs text-slate-400">Synthetic examples only. No transcripts are transmitted or stored. Selection count is not a token estimate or measured quality score.</p>
    </div>
  );
}

export default function AIAcademicWorkspace() {
  return (
    <CaseStudyLayout
      project={project}
      headline="Separating durable workspace knowledge from conversational history"
      role="Independent research & software architecture"
      period="Fall 2026 · Research and design stage"
      metrics={[
        { value: "4", label: "Proposed information layers" },
        { value: "3", label: "Planned comparison conditions" },
        { value: "2", label: "Motivating workflow domains" },
      ]}
      sections={[
        { id: "overview", title: "Motivation & hypothesis", content: <>
          <p>This project originated from my experience using AI throughout extended software development projects and university courses. As conversations grew, I encountered increasing friction, including slow responses, incorrect recollection and repeated explanations of earlier decisions.</p>
          <p>I preserved original and successor conversations created through structured handoffs. Those experiences led me to a research question: can separating persistent workspace state from raw conversation history improve continuity, accuracy and context efficiency?</p>
          <p>The proposed contribution is not the invention of AI memory. It is the design and evaluation of inspectable workspace state, user-reviewed handoffs and context-health feedback in real longitudinal workflows.</p>
        </> },
        { id: "architecture", title: "Proposed architecture", content: <>
          <p>The Workspace abstraction is intended to support both courses and software projects. The proposed system separates the user interface, application service, durable state, context assembly and model inference.</p>
          <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/50 p-4 sm:p-6">
            <div className="rounded-xl border border-violet-400/30 bg-violet-500/10 p-4 text-center"><h3 className="font-semibold text-white">React · TypeScript · Vite</h3><p className="text-sm">Workspace UI, Chat, Memory Inspector, Context Health</p></div>
            <div aria-hidden="true" className="text-center text-violet-300"><ArrowDown size={18} aria-hidden="true" className="mx-auto"/></div>
            <div className="rounded-xl border border-sky-400/30 bg-sky-500/10 p-4 text-center"><h3 className="font-semibold text-white">Python · FastAPI</h3><p className="text-sm">Application API, context assembly and handoff generation</p></div>
            <div aria-hidden="true" className="text-center text-violet-300"><ArrowDown size={18} aria-hidden="true" className="mx-auto"/></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 p-4"><h3 className="font-semibold text-white">SQLite</h3><p className="text-sm">Workspace state, dialogue and handoff snapshots</p></div>
              <div className="rounded-xl border border-white/10 p-4"><h3 className="font-semibold text-white">Context Engine</h3><p className="text-sm">Select relevant state and assemble model requests</p></div>
            </div>
            <div aria-hidden="true" className="text-center text-violet-300"><ArrowDown size={18} aria-hidden="true" className="mx-auto"/></div>
            <div className="rounded-xl border border-violet-400/30 p-4 text-center"><h3 className="font-semibold text-white">Provider-independent model interface</h3><div className="mt-3 grid gap-3 sm:grid-cols-2"><div className="rounded-lg bg-white/5 p-3">Ollama · Local inference</div><div className="rounded-lg bg-white/5 p-3">Hosted model API</div></div></div>
            <p className="text-xs text-slate-400">Conceptual service and data-flow diagram; not a deployed system.</p>
          </div>
          <dl className="grid gap-3 sm:grid-cols-2">{layers.map(([name, detail]) => <div key={name} className="rounded-xl border border-white/10 p-4"><dt className="font-semibold text-white">{name}</dt><dd className="mt-1 text-sm">{detail}</dd></div>)}</dl>
        </> },
        { id: "handoff", title: "Continue Fresh & user control", content: <>
          <p>Continue Fresh would let users review a structured handoff, distinguish current decisions from obsolete discussion, and begin a fresh conversation without treating the entire previous transcript as permanent knowledge. A Memory Inspector would make durable records visible and correctable.</p>
          <HandoffDemo />
        </> },
        { id: "health", title: "Context Health", content: <>
          <p>Context Health is a proposed indicator, not a calibrated measure of model reliability. Potential signals include context size, conversation growth, repeated corrections and reported user friction. Token pressure and observed degradation should be evaluated separately rather than assumed to be equivalent.</p>
          <p>Professor feedback in October 2026 encouraged me to investigate prior research and use a confusion matrix to evaluate whether handoff recommendations correspond to meaningful user difficulties. A future experiment would define reference labels, then examine false positives, false negatives, precision and recall.</p>
          <p>Prompt clarity and token efficiency are additional research questions; neither is assumed to guarantee better answers.</p>
        </> },
        { id: "evaluation", title: "Evaluation strategy", content: <>
          <p>The planned experiment compares three context strategies using the same selected historical checkpoints and known project or course requirements. Software development offers concrete tests of technical-decision retention, while coursework provides a parallel domain.</p>
          <div className="grid gap-3 md:grid-cols-3">{conditions.map(([title, description]) => <div key={title} className="rounded-xl border border-white/10 bg-slate-950/50 p-4"><h3 className="font-semibold text-violet-200">{title}</h3><p className="mt-2 text-sm">{description}</p></div>)}</div>
          <h3 className="font-semibold text-white">Planned comparison measures</h3>
          <ul className="list-disc space-y-1 pl-5"><li>Accuracy of retained requirements and decisions.</li><li>Preservation of unresolved tasks and avoidance of stale information.</li><li>Unnecessary context carried forward, token usage and response latency.</li><li>Unsupported claims and the need for repeated user explanations.</li></ul>
          <p className="text-sm text-slate-400">A future evaluation would use matched questions and controlled model settings with reference answers. No benchmark results are claimed here. Historical material would be sanitized before use or publication.</p>
        </> },
        { id: "next", title: "Research status & next steps", content: <>
          <p>This is an independent research and architecture proposal, not a completed AI workspace. The interactive example on this page demonstrates the intended user experience only. Novelty, inference quality, handoff effectiveness and context-health accuracy remain unverified.</p>
          <ol className="list-decimal space-y-2 pl-5"><li>Conduct a focused literature review of memory management, context compression and longitudinal AI evaluation.</li><li>Define comparison fixtures, reference handoffs and measurable success criteria.</li><li>Build a small FastAPI and model-provider integration spike, then prototype persistent workspace state.</li><li>Implement Continue Fresh and Context Health incrementally, evaluate against baseline conditions and document limitations.</li></ol>
          <p>The project is a potential capstone direction; the final scope and implementation will depend on research findings and feasibility.</p>
        </> },
      ]}
    />
  );
}
