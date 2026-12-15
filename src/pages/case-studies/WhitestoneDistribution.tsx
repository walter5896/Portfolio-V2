import { useState } from "react";
import CaseStudyLayout, { CodeExcerpt } from "../../components/case-study/CaseStudyLayout";
import { projects } from "../../data/projects";

const project = projects.find((p) => p.id === "whitestone-distribution")!;

// Fictional records: this demonstration never contacts the client's database.
const sampleSlabs = [
  { name: "Ivory Vein", material: "Quartzite", status: "Available", finish: "Polished", tone: "from-stone-100 via-stone-400 to-amber-100" },
  { name: "Midnight Ridge", material: "Granite", status: "On hold", finish: "Honed", tone: "from-zinc-950 via-slate-500 to-zinc-800" },
  { name: "Alpine Mist", material: "Marble", status: "Available", finish: "Polished", tone: "from-white via-slate-300 to-slate-100" },
  { name: "Copper Dune", material: "Granite", status: "Sold", finish: "Polished", tone: "from-amber-800 via-orange-200 to-stone-500" },
];

function InventoryDemo() {
  const [search, setSearch] = useState("");
  const [material, setMaterial] = useState("all");
  const [status, setStatus] = useState("all");
  const filtered = sampleSlabs.filter((slab) =>
    `${slab.name} ${slab.material} ${slab.status} ${slab.finish}`.toLowerCase().includes(search.trim().toLowerCase()) &&
    (material === "all" || slab.material === material) &&
    (status === "all" || slab.status === status)
  );
  const inputStyle = "mt-1 w-full rounded-lg border border-white/20 bg-slate-950 px-3 py-2 text-sm text-white";

  return (
    <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-950/60 p-4 sm:p-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-200">Interactive reconstruction</p>
        <h3 className="mt-2 text-xl font-semibold text-white">Explore sample inventory</h3>
        <p className="mt-1 text-sm">Fictional records and abstract color swatches, not actual stone photographs or live client inventory. This simplified demonstration reproduces three of the original filter criteria.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-sm">Search<input className={inputStyle} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search slabs" /></label>
        <label className="text-sm">Material<select className={inputStyle} value={material} onChange={(e) => setMaterial(e.target.value)}>{["all", "Quartzite", "Granite", "Marble"].map((value) => <option key={value} value={value}>{value === "all" ? "All materials" : value}</option>)}</select></label>
        <label className="text-sm">Availability<select className={inputStyle} value={status} onChange={(e) => setStatus(e.target.value)}>{["all", "Available", "On hold", "Sold"].map((value) => <option key={value} value={value}>{value === "all" ? "All statuses" : value}</option>)}</select></label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm">{filtered.length} of {sampleSlabs.length} sample slabs</p>
        <button type="button" onClick={() => { setSearch(""); setMaterial("all"); setStatus("all"); }} className="rounded-lg border border-white/20 px-3 py-2 text-sm hover:bg-white/10">Reset filters</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.map((slab) => (
          <article key={slab.name} className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
            <div aria-hidden="true" className={`h-20 bg-gradient-to-br ${slab.tone}`} />
            <div className="space-y-1 p-4">
              <h4 className="font-semibold text-white">{slab.name}</h4>
              <p className="text-sm">{slab.material} · {slab.finish}</p>
              <p className="text-sm font-medium text-amber-200">{slab.status}</p>
            </div>
          </article>
        ))}
        {filtered.length === 0 && <p className="rounded-lg border border-dashed border-white/20 p-4 text-sm sm:col-span-2">No sample slabs match these filters. Try resetting your selection.</p>}
      </div>
    </div>
  );
}

const flows = [
  { title: "Public inventory", stages: ["Browse / filter slabs", "React query and mapping layer", "Supabase slabs + slab_images"] },
  { title: "Fabricator lead workflow", stages: ["Validate inquiry form", "Insert inquiry record", "Admin review and status updates"] },
  { title: "Inventory administration", stages: ["Sign in and check profile", "Inventory management interface", "Supabase records + image storage"] },
];

export default function WhitestoneDistribution() {
  return (
    <CaseStudyLayout
      project={project}
      headline="Connecting stone inventory, fabricator inquiries and business operations"
      role="Independent developer · Paid commercial consultation"
      period="2026 · Partial commercial implementation"
      metrics={[
        { value: "7", label: "Inventory filter criteria" },
        { value: "3", label: "Protected admin routes" },
        { value: "5", label: "Inquiry workflow statuses" },
      ]}
      sections={[
        {
          id: "overview",
          title: "Business context & scope",
          content: <>
            <p>I provided paid consultation and developed portions of a commercial web application for a stone distribution business. The scope shifted from the original granite-focused concept toward a distribution-oriented platform with public inventory discovery, fabricator communication and internal inventory management.</p>
            <p>Instead of treating the website as a static catalog, I worked toward a system in which inventory records and their associated images could be maintained through an administrative interface and displayed dynamically to prospective buyers.</p>
            <p className="rounded-xl border border-amber-300/20 bg-amber-300/5 p-4 text-sm text-amber-100">Project status: partial commercial development. This case study describes the source implementation, not a completed client handoff or verified production deployment.</p>
          </>,
        },
        {
          id: "architecture",
          title: "Application architecture",
          content: <>
            <p>The application uses React and TypeScript for its interface, React Router for navigation, Vite for development and builds, and Supabase for database queries, authentication and image storage. Netlify configuration is included in the repository.</p>
            <div className="space-y-4">{flows.map((flow) => <div key={flow.title} className="rounded-xl border border-white/10 bg-slate-950/50 p-4"><h3 className="mb-3 font-semibold text-white">{flow.title}</h3><ol className="grid gap-2 sm:grid-cols-3">{flow.stages.map((stage, index) => <li key={stage} className="rounded-lg border border-white/10 p-3 text-sm"><span className="mb-1 block font-mono text-xs text-amber-200">0{index + 1}</span>{stage}</li>)}</ol></div>)}</div>
            <p className="text-sm text-slate-400">Logical flows reconstructed from the source. These illustrate intended application behavior, not verified production traffic.</p>
          </>,
        },
        {
          id: "inventory",
          title: "Inventory discovery & data modeling",
          content: <>
            <p>The public inventory view retrieves active slab records with their associated images. The mapping layer converts database field names into typed front-end objects, filters hidden gallery images, sorts primary images first and supplies fallback values when fields are missing.</p>
            <p>A custom React hook combines text search with material, color family, thickness, inventory type, finish and availability filters. The detail route uses a slab slug to request an active record.</p>
            <InventoryDemo />
            <CodeExcerpt label="Source excerpt · slabQueries.ts · active inventory query" code={`const { data, error } = await supabase
    .from("slabs")
    .select(slabSelect)
    .eq("is_active", true)
    .order("is_featured", { ascending: false })
    .order("is_new_arrival", { ascending: false })
    .order("created_at", { ascending: false });`} />
          </>,
        },
        {
          id: "admin",
          title: "Administrative workflows",
          content: <>
            <p>The administrative area contains a dashboard, an inquiries page and a slab management page protected by a shared route component. The source checks for an authenticated session and an approved administrator profile before rendering these views.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 p-4"><h3 className="font-semibold text-white">Slab lifecycle</h3><p className="mt-2 text-sm">Create and edit inventory records, set availability, toggle active and featured states, and manage supplier-oriented fields such as bundle and block identifiers.</p></div>
              <div className="rounded-xl border border-white/10 p-4"><h3 className="font-semibold text-white">Image lifecycle</h3><p className="mt-2 text-sm">Upload and remove images, reorder gallery items, choose a primary image, and control image visibility.</p></div>
              <div className="rounded-xl border border-white/10 p-4 sm:col-span-2"><h3 className="font-semibold text-white">Inquiry management</h3><p className="mt-2 text-sm">Search and filter submitted inquiries and track their workflow status.</p><div className="mt-3 flex flex-wrap gap-2">{["New", "Contacted", "Quoted", "Closed", "Archived"].map((status) => <span key={status} className="rounded-full border border-amber-300/20 bg-amber-300/5 px-3 py-1 text-xs text-amber-100">{status}</span>)}</div></div>
            </div>
            <p>The route guard is a user-interface access check, not a complete security boundary. Database authorization and storage policies must independently enforce permissions. Deployed policies were not available for verification.</p>
          </>,
        },
        {
          id: "engineering",
          title: "Engineering decisions & business value",
          content: <>
            <p>I separated data access, mapping, filtering and reusable presentation components so public inventory views and administration could evolve without tightly coupling every page to the database response format.</p>
            <p>The fabricator inquiry form validates a name or company, at least one contact method and the requested service before attempting to insert a record. Loading, error and success states make the workflow more transparent. Pricing and reservations were directed toward direct business contact rather than an automated checkout.</p>
            <p>These features were intended to reduce manual catalog updates and improve qualified lead handling. No measured commercial outcomes or conversion improvements are claimed.</p>
          </>,
        },
        {
          id: "reflection",
          title: "Limitations & next steps",
          content: <>
            <p>The engagement ended before a completed delivery. The source demonstrates substantial application development, but live database operations, production authorization, and client adoption have not been independently verified for this case study.</p>
            <p>Next steps would include explicit public database field selection and policy review, isolated integration testing, form abuse protection, accessibility testing, and acceptance testing against agreed business requirements.</p>
            <p>The interactive inventory example above operates entirely inside this portfolio using synthetic data. No client credentials, internal records or live endpoints are embedded.</p>
          </>,
        },
      ]}
    />
  );
}
