import { ArrowRight, ArrowDown } from "lucide-react";
import { useState } from "react";
import CaseStudyLayout, { CodeExcerpt } from "../../components/case-study/CaseStudyLayout";
import { projects } from "../../data/projects";

const project = projects.find((p) => p.id === "club-ability")!;

// Selected copy from the original Club Ability Home and Header components.
// This small portfolio demonstration is not the original website or its router.
const previewCopy = {
  en: {
    programs: "Programs",
    about: "About",
    involved: "Get Involved",
    title: "Hands-On Technology Programs for Kids & Teens",
    description: "Learn coding, design, and real-world tech skills in a fun and supportive environment.",
    action: "View Programs",
    cards: ["Programming", "Marketing", "Artificial Intelligence"],
  },
  es: {
    programs: "Programas",
    about: "Sobre Nosotros",
    involved: "Participa",
    title: "Programas prácticos de tecnología para niños y adolescentes",
    description: "Aprende programación, diseño y habilidades tecnológicas del mundo real en un ambiente divertido y de apoyo.",
    action: "Ver Programas",
    cards: ["Programación", "Marketing", "Inteligencia Artificial"],
  },
};

function BilingualPreview() {
  const [language, setLanguage] = useState<"en" | "es">("en");
  const t = previewCopy[language];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/15">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 px-4 py-3">
        <p className="text-sm font-semibold text-white">Interactive language demonstration</p>
        <div role="group" aria-label="Preview language" className="flex gap-1 rounded-lg border border-white/15 p-1">
          {(["en", "es"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={language === option}
              onClick={() => setLanguage(option)}
              className={`rounded-md px-3 py-1.5 text-sm font-semibold focus-visible:outline focus-visible:outline-cyan-300 ${language === option ? "bg-cyan-200 text-slate-950" : "text-slate-300 hover:bg-white/10"}`}
            >
              {option === "en" ? "English" : "Español"}
            </button>
          ))}
        </div>
      </div>
      <div lang={language} className="bg-[#f2f8fa] text-[#062430]">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#062430] px-5 py-4 text-white">
          <span className="font-bold tracking-tight">Club Ability</span>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm">
            <span>{t.programs}</span><span>{t.about}</span><span>{t.involved}</span>
          </div>
        </div>
        <div className="p-5 sm:p-9">
          <p className="text-xs font-bold uppercase tracking-widest text-[#17667c]">Club Ability</p>
          <h3 className="mt-3 max-w-2xl text-2xl font-bold leading-tight sm:text-4xl">{t.title}</h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed sm:text-base">{t.description}</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#0c3a4a] px-4 py-2 text-sm font-semibold text-white">{t.action} <ArrowRight size={16} aria-hidden="true"/></p>
          <div className="mt-6 grid gap-2 sm:grid-cols-3">
            {t.cards.map((card) => <div key={card} className="rounded-lg border border-[#c1d5db] bg-white p-3 text-sm font-semibold">{card}</div>)}
          </div>
        </div>
      </div>
      <p className="bg-slate-950 px-4 py-3 text-xs text-slate-300">Recreated preview using original bilingual copy. Only the language selector is interactive; navigation and program cards are illustrative.</p>
    </div>
  );
}

const journeys = [
  { title: "Discover and enroll", steps: ["Home", "Programs", "Program detail", "Registration", "Thank you"] },
  { title: "Express interest", steps: ["Programs", "Get started", "Interest submitted"] },
  { title: "Support the organization", steps: ["Get involved", "Donate / Volunteer / Sponsors"] },
];

const languageExcerpt = `const [language, setLanguage] = useState<Language>("en");

const value = useMemo(
  () => ({
    language,
    setLanguage,
    toggleLanguage: () => {
      setLanguage((prev) => (prev === "en" ? "es" : "en"));
    },
  }),
  [language]
);`;

export default function ClubAbility() {
  return (
    <CaseStudyLayout
      project={project}
      headline="A bilingual technology education website redesign"
      role="Front-end developer · UI/UX contributor in a collaborative academic team"
      period="UVU UI/UX coursework"
      metrics={[
        { value: "15", label: "Implemented page routes" },
        { value: "2", label: "Interface languages" },
        { value: "1", label: "Shared language context" },
      ]}
      sections={[
        {
          id: "overview",
          title: "Overview & my contribution",
          content: <>
            <p>Club Ability was a collaborative academic redesign centered on making technology education programs easier for families to explore and understand. The website also provides pathways for community members to learn about volunteering, donating and sponsorship.</p>
            <p>I constructed the React front end myself, contributed to the UI/UX design of several pages, and implemented the English and Spanish language functionality. My teammates contributed to the UI/UX work. The resulting prototype brings our collaborative design work into a single, navigable application.</p>
            <p className="text-sm text-slate-400">This case study documents the academic prototype, not a commissioned production deployment or a claim of sole ownership of the entire visual design.</p>
          </>,
        },
        {
          id: "experience",
          title: "User journeys & information architecture",
          content: <>
            <p>The application organizes content around the needs of families exploring technology courses and community members interested in supporting the organization. A shared layout provides consistent navigation across fifteen page routes.</p>
            <div className="space-y-3">
              {journeys.map((journey) => (
                <div key={journey.title} className="rounded-xl border border-white/10 bg-slate-950/50 p-4">
                  <h3 className="font-semibold text-white">{journey.title}</h3>
                  <ol className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                    {journey.steps.map((step, index) => (
                      <li key={step} className="flex items-center gap-2">
                        {index > 0 && <ArrowRight size={16} aria-hidden="true" className="text-cyan-300 shrink-0"/>}
                        <span className="rounded-lg border border-cyan-300/20 bg-cyan-300/5 px-3 py-2">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
            <p>The program directory supports client-side text search, category and age filtering, and alphabetical sorting. A program detail view presents class information and routes users toward registration or a class-interest form.</p>
          </>,
        },
        {
          id: "internationalization",
          title: "Bilingual interface engineering",
          content: <>
            <p>One of my primary technical contributions was integrating a shared language state using React Context. All fifteen page components, the header, footer and login overlay consume that state. Instead of maintaining separate English and Spanish routes, the interface selects localized content based on the active language.</p>
            <BilingualPreview />
            <CodeExcerpt label="LanguageContext.tsx — original state and toggle logic" code={languageExcerpt} />
            <p>Keeping the language provider above the route tree allows the selected language to remain available across client-side navigation. Each page holds its own English and Spanish copy. Stable category and age identifiers separate the underlying filter values from translated labels.</p>
          </>,
        },
        {
          id: "architecture",
          title: "Front-end implementation",
          content: <>
            <div className="rounded-xl border border-white/10 bg-slate-950/50 p-5">
              <div className="rounded-lg border border-cyan-300/30 bg-cyan-300/10 p-3 text-center font-mono text-sm text-cyan-100">LanguageProvider</div>
              <div aria-hidden="true" className="py-2 text-center text-cyan-300"><ArrowDown size={18} aria-hidden="true" className="mx-auto"/></div>
              <div className="rounded-lg border border-white/15 p-3 text-center font-mono text-sm text-white">Routes → RootLayout</div>
              <div aria-hidden="true" className="py-2 text-center text-cyan-300"><ArrowDown size={18} aria-hidden="true" className="mx-auto"/></div>
              <div className="grid gap-2 sm:grid-cols-3">
                {["Header / Footer", "Outlet: 15 pages", "Login overlay"].map((item) => <div key={item} className="rounded-lg border border-white/10 p-3 text-center text-sm">{item}</div>)}
              </div>
              <p className="mt-4 text-center text-xs text-slate-400">Simplified component hierarchy from App.tsx and RootLayout.tsx</p>
            </div>
            <h3 className="font-semibold text-white">Reusable layout and responsive interfaces</h3>
            <p>React Router handles page navigation; the root layout shares the header, footer and login overlay. CSS media queries adapt navigation, grids and forms for smaller screens. The mobile menu includes language switching as well as navigation.</p>
            <h3 className="font-semibold text-white">Interactive prototype flows</h3>
            <p>Program discovery, registration, class-interest, donation and volunteer interfaces demonstrate how the proposed experience could work. Form controls and navigation are implemented on the client, while confirmation pages model the next step in a user journey.</p>
          </>,
        },
        {
          id: "reflection",
          title: "Outcome, limitations & next steps",
          content: <>
            <p>The completed academic front-end prototype demonstrates collaborative design translation, responsive development, multi-page application structure and bilingual interaction. The source repository is the implementation evidence; original Figma process assets are not currently included in this case study.</p>
            <p>The current project does not establish live payments, authentication or backend registration. Some program detail content is illustrative rather than dynamically loaded. Language selection is kept in memory and resets on refresh; the prototype has not been independently audited for accessibility or translation quality.</p>
            <p>Next steps would include real backend integrations, persistent language preferences, document-language synchronization, accessibility and keyboard testing, and validating the user journeys with representative families.</p>
          </>,
        },
      ]}
    />
  );
}
