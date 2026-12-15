import { ArrowDown, ArrowUpDown } from "lucide-react";
import CaseStudyLayout, {
  CodeExcerpt,
  DemoVideo,
} from "../../components/case-study/CaseStudyLayout";
import { projects } from "../../data/projects";

const project = projects.find((p) => p.id === "infernal-arena")!;

const modules = [
  ["Application flow", "main.py · arena.py · tutorial.py", "Main menu, arena hub, encounter selection, and interactive onboarding."],
  ["Character & opponents", "character.py · enemies.py", "Player initialization, attributes, opponent definitions and attack pools."],
  ["Combat & magic", "combat.py · magic.py", "Turn resolution, damage, spells, potion use, boss phases and timed effects."],
  ["Inventory & economy", "inventory.py · loot.py · shop.py", "Resource tracking, randomized rewards, purchase checks and permanent upgrades."],
  ["Progression & persistence", "progression.py · save_system.py", "Experience thresholds, attribute increases, JSON saves and load validation."],
];

const encounters = [
  ["01", "The Hollow Revenant", "75 HP", "Physical strikes and heavy attacks"],
  ["02", "The Plaguebound Alchemist", "110 HP", "Magic and poison"],
  ["03", "The Obsidian Executioner", "145 HP", "Heavy attacks, bleeding and armor reduction"],
  ["04", "The Ashen Sovereign", "200 HP", "Two-phase boss with mana-draining magic"],
];

const tests = [
  ["Normal", "Start a new game and view stats", "Level 1, 100 HP, 50 MP, 0 gold"],
  ["Boundary", "Buy a health potion with exactly 15 gold", "Purchase succeeds; 0 gold, 3 health potions"],
  ["Invalid input", "Enter 99 at the arena hub, then 2", "Invalid choice rejected; merchant opens"],
  ["Resource validation", "Buy a health potion with 0 gold", "Purchase rejected; state unchanged"],
  ["Progression", "Award exactly 50 XP to a new character", "Level 2, 0 remaining XP, 110 maximum HP"],
  ["Persistence", "Save and reload a character", "Reloaded dictionary matches original"],
];

export default function InfernalArena() {
  return (
    <CaseStudyLayout
      project={project}
      headline="The Alchemist’s Ascension — a modular turn-based Python RPG"
      role="Sole developer · INFO 1200 academic project"
      period="Fall 2026 · December 2026"
      metrics={[
        { value: "12", label: "Python modules" },
        { value: "53", label: "Defined functions" },
        { value: "0", label: "Third-party dependencies" },
      ]}
      sections={[
        {
          id: "overview",
          title: "Overview",
          content: (
            <>
              <p className="border-l-2 border-amber-400 pl-4 text-lg italic text-amber-100">Through destruction comes transformation.</p>
              <p>I wanted to take the programming concepts I learned throughout the semester and see how far I could push them into a complete, playable application. Infernal Arena combines my interest in dark fantasy with strategic resource management and character progression.</p>
              <p>As the sole developer, I designed four progressively more difficult encounters, a combat engine, a merchant economy, a leveling system, and persistent character data. Victories unlock new opportunities; upgrades directly influence later combat.</p>
              <p className="text-sm text-slate-400">Source inventory: 1,582 lines across 12 Python files, including comments and blank lines. Developed with Python 3.14 on Windows using the standard library.</p>
            </>
          ),
        },
        {
          id: "demo",
          title: "Gameplay demonstration",
          content: (
            <>
              <p>Recorded walkthrough of the working game, including combat, player progression, merchant interactions and application logic.</p>
              <DemoVideo videoId="O_wot77bCZY" title="Infernal Arena — The Alchemist’s Ascension final demonstration" />
            </>
          ),
        },
        {
          id: "architecture",
          title: "Software architecture",
          content: (
            <>
              <p>Rather than place every feature in a single file, I divided responsibilities into twelve modules. Functions pass and modify shared character dictionaries, keeping health, gold, experience, inventory and unlocked abilities synchronized across systems.</p>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-5 sm:p-6">
                <div className="mx-auto max-w-sm rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-center">
                  <p className="font-mono font-semibold text-amber-200">main.py → arena.py</p>
                  <p className="mt-1 text-sm">Menu and game orchestration</p>
                </div>
                <div aria-hidden="true" className="py-2 text-center text-amber-300"><ArrowDown size={18} aria-hidden="true" className="mx-auto"/></div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[["Combat", "Turns · spells · effects"], ["Economy", "Loot · inventory · shop"], ["Progression", "XP · attributes · unlocks"]].map(([title, detail]) => (
                    <div key={title} className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
                      <h3 className="font-semibold text-white">{title}</h3><p className="mt-2 text-xs">{detail}</p>
                    </div>
                  ))}
                </div>
                <div aria-hidden="true" className="py-2 text-center text-amber-300"><ArrowUpDown size={18} aria-hidden="true" className="mx-auto"/></div>
                <div className="rounded-xl border border-amber-400/30 bg-amber-400/5 p-4 text-center">
                  <p className="font-semibold text-amber-200">Shared character dictionary</p>
                  <p className="mt-1 text-sm">Character state ↔ JSON save/load</p>
                </div>
                <p className="mt-4 text-xs text-slate-400">Conceptual system diagram; not a complete import or dependency graph.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {modules.map(([title, files, detail]) => (
                  <div key={title} className="rounded-xl border border-white/10 bg-slate-950/40 p-4">
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className="my-2 break-words font-mono text-xs text-amber-200">{files}</p>
                    <p className="text-sm">{detail}</p>
                  </div>
                ))}
              </div>
            </>
          ),
        },
        {
          id: "gameplay",
          title: "Connected gameplay systems",
          content: (
            <>
              <p>Each combatant receives two actions per turn. The player chooses between physical attacks, spells, potions and ending a turn early. Mana, health, critical hits and status effects make those decisions consequential.</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {encounters.map(([number, name, hp, detail]) => (
                  <div key={number} className="rounded-xl border border-white/10 bg-slate-950/40 p-5">
                    <div className="flex items-center justify-between gap-3"><span className="font-mono text-amber-300">{number}</span><span className="text-sm text-slate-400">{hp}</span></div>
                    <h3 className="mt-2 font-semibold text-white">{name}</h3><p className="mt-2 text-sm">{detail}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                <h3 className="font-semibold text-white">The progression loop</h3>
                <ol className="mt-4 grid gap-2 sm:grid-cols-4">
                  {["Challenge an opponent", "Earn XP, gold & loot", "Level up & buy upgrades", "Return stronger"].map((step, index) => <li key={step} className="rounded-lg border border-white/10 p-3 text-sm"><span className="mb-1 block font-mono text-amber-300">0{index + 1}</span>{step}</li>)}
                </ol>
                <p className="mt-4 text-sm">Combat rewards feed the merchant and leveling systems, and those systems improve future combat. Previously defeated opponents remain available for repeat encounters.</p>
              </div>
            </>
          ),
        },
        {
          id: "implementation",
          title: "Engineering decisions",
          content: (
            <>
              <h3 className="font-semibold text-white">Reusable damage and state updates</h3>
              <p>Damage calculation is separate from applying damage. Physical damage incorporates strength, a random bonus, effective defense and critical hits. The state update clamps health at zero so the same function can safely serve different combatants.</p>
              <CodeExcerpt label="combat.py · apply_damage (comments omitted)" code={'def apply_damage(defender, damage):\n    defender["health"] = max(\n        0,\n        defender["health"] - damage\n    )'} />
              <h3 className="font-semibold text-white">Progression and boundary handling</h3>
              <p>Experience thresholds increase with each level. A loop processes multiple qualifying level-ups, carrying forward leftover experience instead of discarding it.</p>
              <CodeExcerpt label="progression.py · level-up loop (comments omitted)" code={'while player["experience"] >= player["experience_to_next_level"]:\n    player["experience"] -= player["experience_to_next_level"]\n    level_up(player)'} />
              <h3 className="font-semibold text-white">Extensible effects and enemy decisions</h3>
              <p>Active effects are stored as dictionaries within a list. Each affected turn processes damage or armor effects, decrements remaining duration, and retains only effects that have not expired. The final boss switches its attack pool when its turn begins at or below half health.</p>
              <h3 className="font-semibold text-white">Persistent state</h3>
              <p>JSON serialization preserves the character dictionary between sessions without external dependencies. Loading verifies the dictionary and required keys, and catches missing files, invalid JSON and file-access errors. This is basic structural validation, not comprehensive schema validation.</p>
              <CodeExcerpt label="save_system.py · serialization (comments omitted)" code={'with open(SAVE_FILE, "w", encoding="utf-8") as file:\n    json.dump(player, file, indent=4)'} />
            </>
          ),
        },
        {
          id: "testing",
          title: "Testing & validation",
          content: (
            <>
              <p>Six successful functional checks were recorded in the final project documentation on December 8, 2026. Tests using prepared character data were intentionally separated from naturally earned gameplay progression.</p>
              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full min-w-[540px] text-left text-sm">
                  <thead className="bg-white/5 text-white"><tr>{["Category", "Scenario", "Observed result", "Status"].map((heading) => <th scope="col" key={heading} className="p-3 font-semibold">{heading}</th>)}</tr></thead>
                  <tbody>{tests.map(([category, scenario, result]) => <tr key={category} className="border-t border-white/10"><th scope="row" className="p-3 font-medium text-white">{category}</th><td className="p-3">{scenario}</td><td className="p-3">{result}</td><td className="p-3 font-semibold text-emerald-300">Pass</td></tr>)}</tbody>
                </table>
              </div>
              <p className="text-sm text-slate-400">These are documented functional checks, not a claim of exhaustive test coverage or an automated test suite.</p>
            </>
          ),
        },
        {
          id: "reflection",
          title: "Reflection & next steps",
          content: (
            <>
              <p>This project taught me how important it is to keep separate systems connected through a consistent data model. Combat balancing, input validation and persistence become more important as the number of interacting features increases.</p>
              <p>Future improvements would include typed character models, more extensive save validation, atomic save-file replacement, deterministic combat tests using controlled random seeds, and automated regression tests. The current application is a terminal game with a single manually saved character file.</p>
              <div className="rounded-xl border border-white/10 bg-slate-950/50 p-4">
                <h3 className="mb-2 font-semibold text-white">Run locally</h3>
                <p className="mb-3 text-sm">With Python 3 installed, keep all twelve modules together and launch from the project folder.</p>
                <CodeExcerpt label="Terminal" code="python main.py" />
              </div>
            </>
          ),
        },
      ]}
    />
  );
}
