import { ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";

const channels = [
  {
    title: "LinkedIn",
    detail: "Professional connections and career opportunities",
    href: "https://www.linkedin.com/in/walter-blundell-82a0a81b9/",
    Icon: Linkedin,
  },
  {
    title: "GitHub",
    detail: "Source code, repositories and technical documentation",
    href: "https://github.com/walter5896",
    Icon: Github,
  },
  {
    title: "Professional resume (PDF)",
    detail: "Experience, education, technical skills and credentials",
    href: "/Walter-Blundell-Resume.pdf",
    Icon: FileText,
  },
];

export default function Contact() {
  return (
    <main className="folio-shell">
      <section className="folio-container folio-index">
        <p className="folio-kicker">Walter Blundell / Contact</p>
        <h1>Let's build <em>something meaningful.</em></h1>
        <p className="folio-lead">
          I'm interested in software engineering internships, full-stack development,
          systems engineering and collaborative applied AI research.
        </p>
        <p className="folio-muted">
          Whether you're recruiting, exploring a project or looking to discuss
          technical ideas, email is the best way to reach me.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <section aria-labelledby="direct-contact" className="min-w-0 border border-[var(--folio-line)] bg-white/[0.025] p-6 sm:p-8">
            <p className="folio-kicker">01 / Direct contact</p>
            <h2 id="direct-contact" className="mt-3">Start a conversation.</h2>
            <p className="folio-muted mt-3">Based in Provo, Utah. Open to discussing internships, freelance projects and research opportunities.</p>
            <div className="mt-6">
              <a className="folio-button max-w-full" href="mailto:wbblundell333@gmail.com">
                <Mail size={18} aria-hidden="true" /> Email me
              </a>
              <p className="folio-muted mt-3 break-all">wbblundell333@gmail.com</p>
            </div>
          </section>

          <section aria-labelledby="professional-links" className="min-w-0 border border-[var(--folio-line)] bg-white/[0.025] p-6 sm:p-8">
            <p className="folio-kicker">02 / Professional links</p>
            <h2 id="professional-links" className="mt-3">Explore my background.</h2>
            <div className="mt-5 grid gap-3">
              {channels.map(({ title, detail, href, Icon }) => (
                <a key={title} href={href} target="_blank" rel="noopener noreferrer"
                  className="group flex min-w-0 items-start gap-3 border border-[var(--folio-line)] p-4 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--folio-brass)]">
                  <Icon size={21} className="mt-0.5 shrink-0 text-[var(--folio-brass)]" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-[var(--folio-muted)]">{detail}</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                  <ArrowUpRight size={17} className="mt-1 shrink-0 text-[var(--folio-brass)]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
