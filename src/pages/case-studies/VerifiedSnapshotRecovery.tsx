import CaseStudyLayout, {
  CodeExcerpt,
  DemoVideo,
  EvidenceImage,
} from "../../components/case-study/CaseStudyLayout";

import { projects } from "../../data/projects";
import snapshots from "../../assets/vsr/snapshots.webp";
import hardlinks from "../../assets/vsr/hardlinks.webp";
import journal from "../../assets/vsr/journal.webp";

const project = projects.find(
  (p) => p.id === "verified-snapshot-recovery"
)!;

const stages = [
  [
    "01",
    "Validate & lock",
    "Check privileges, repository and source access; acquire an exclusive backup lock.",
  ],
  [
    "02",
    "Stage & synchronize",
    "Create a temporary candidate, hard-link unchanged history and synchronize the source via rsync over SSH.",
  ],
  [
    "03",
    "Verify",
    "Generate and independently check the SHA-256 manifest before publishing.",
  ],
  [
    "04",
    "Rotate & publish",
    "Rotate ten retained snapshots only after successful synchronization and verification.",
  ],
  [
    "05",
    "Discover & recover",
    "Browse or search historical files, inspect candidates and restore independent copies with integrity checks.",
  ],
];

export default function VerifiedSnapshotRecovery() {
  return (
    <CaseStudyLayout
      project={project}
      headline="VSR v1.1 — integrity-aware backup and recovery for Linux"
      role="Sole developer · IT 1510 academic project"
      period="Fall 2026 · Release v1.1"
      metrics={[
        {
          value: "10",
          label: "Retained snapshots",
        },
        {
          value: "SHA-256",
          label: "File-content integrity",
        },
        {
          value: "2",
          label: "Bash engines",
        },
      ]}
      sections={[
        {
          id: "overview",
          title: "Overview",
          content: (
            <>
              <p>
                I developed Verified Snapshot Recovery individually with
                instructor approval. What began as an automated remote-backup
                assignment became a two-part application for preserving,
                discovering, inspecting, restoring and verifying historical
                files.
              </p>

              <p>
                The central design objective was to prevent an unsuccessful
                synchronization from unnecessarily displacing existing backup
                history, while making recovery more transparent than a simple
                file-copy command.
              </p>

              <p className="text-sm text-slate-400">
                Environment: Debian Linux virtual machine; SSH transport
                demonstrated over localhost. Release v1.1, commit 53f4391.
              </p>
            </>
          ),
        },
        {
          id: "demo",
          title: "Demonstration",
          content: (
            <>
              <p>
                Recorded walkthrough of the backup and recovery workflow.
              </p>

              <DemoVideo
                videoId="IaB7rV9LZ3I"
                title="Verified Snapshot Recovery project demonstration"
              />
            </>
          ),
        },
        {
          id: "architecture",
          title: "System architecture",
          content: (
            <>
              <p>
                The backup engine and interactive recovery console share a
                historical repository and coordinate access using file locking.
                The backup engine stages each new candidate before rotating
                retained snapshots.
              </p>

              <ol className="space-y-3">
                {stages.map(([number, title, detail]) => (
                  <li
                    key={number}
                    className="flex gap-4 rounded-xl border border-white/10 bg-slate-950/50 p-4"
                  >
                    <span className="font-mono text-emerald-300">
                      {number}
                    </span>

                    <div>
                      <h3 className="font-semibold text-white">
                        {title}
                      </h3>

                      <p className="mt-1 text-sm">{detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          ),
        },
        {
          id: "implementation",
          title: "Engineering decisions",
          content: (
            <>
              <h3 className="font-semibold text-white">
                Storage-efficient history
              </h3>

              <p>
                Hard links allow unchanged regular files to share an inode
                across multiple snapshot trees. New candidates are synchronized
                without using in-place data writes, while inherited metadata
                files are unlinked before replacement.
              </p>

              <h3 className="font-semibold text-white">
                Staged verification and concurrency
              </h3>

              <p>
                Exclusive backup and shared recovery locks reduce conflicts.
                A failed rsync or failed manifest verification rejects the
                staged candidate rather than starting normal retention
                rotation. Journal entries communicate start, verification,
                success and skipped operations.
              </p>

              <CodeExcerpt
                label="Verification command used by the backup engine"
                code="sha256sum -c --strict --quiet .vsr-manifest.sha256"
              />

              <h3 className="font-semibold text-white">
                Recovery without overwriting history
              </h3>

              <p>
                The recovery console supports snapshot browsing, historical
                filename searches and independent restored copies, with
                integrity checks before reporting successful restoration.
              </p>
            </>
          ),
        },
        {
          id: "evidence",
          title: "Implementation evidence",
          content: (
            <>
              <p>
                These original terminal captures document the finalized
                classroom implementation.
              </p>

              <EvidenceImage
                src={snapshots}
                alt="Terminal listing backup0 through backup9 with timestamps"
                caption="Ten retained historical snapshots, with backup0 newest and backup9 oldest."
              />

              <EvidenceImage
                src={hardlinks}
                alt="Stat output showing identical device and inode numbers and ten hard links"
                caption="Filesystem evidence: the unchanged file shares one inode across the ten snapshots."
              />

              <EvidenceImage
                src={journal}
                alt="System journal showing start, integrity, success and skipped backup operations"
                caption="Journal evidence of successful integrity verification and repository-lock protection."
              />
            </>
          ),
        },
        {
          id: "reflection",
          title: "Limitations & next steps",
          content: (
            <>
              <p>
                VSR is a demonstrated academic implementation, not a
                production-hardened disaster recovery product. SSH was
                exercised over localhost, so a separate-host deployment
                remains unverified. Snapshot rotation is not a fully atomic
                transaction, and hard links do not make snapshots immutable.
                The checksum manifest covers regular file content rather
                than every filesystem attribute.
              </p>

              <p>
                Future work would include testing against an independent
                host, interruption and failure-injection testing, stronger
                metadata protection, and transactional publication or
                recovery of interrupted rotation.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}