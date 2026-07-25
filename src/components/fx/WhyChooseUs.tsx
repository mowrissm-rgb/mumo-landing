import { Eyebrow, RevealHeading, StaggerGrid, StaggerItem } from "./primitives";

// `id` is what the footer's Platform column deep-links to, so these must stay
// in sync with CAPABILITIES in src/lib/links.ts.
const FEATURES = [
  {
    id: "cap-docking",
    title: "Molecular docking",
    body: "AutoDock Vina 1.2 with Vinardo and consensus rescoring. Any target, any ligand — MUMO attempts what you give it and reports honestly.",
    icon: <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" />,
  },
  {
    id: "cap-admet",
    title: "ADMET & drug-likeness",
    body: "ADMET-AI models for hERG, CYP, Ames and DILI, plus Lipinski, QED and PAINS/BRENK structural alerts on every hit.",
    icon: <path d="M12 21s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.5-7 10-7 10z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill="none" />,
  },
  {
    id: "cap-blast",
    title: "Protein similarity",
    body: "A self-hosted SwissProt BLAST+ finds homologues in seconds — no rate limits, no external service in the loop.",
    icon: <path d="M4 7h7M4 12h13M4 17h9M17 7l3 3-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  },
  {
    id: "cap-interactions",
    title: "Interaction fingerprints",
    body: "ProLIF maps every H-bond, π-stack and hydrophobic contact in the docked pose, drawn as a 2D interaction diagram.",
    icon: <path d="M6 6a2 2 0 110 4 2 2 0 010-4zM18 14a2 2 0 110 4 2 2 0 010-4zM8 8l8 6M6 16h.01M18 6h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />,
  },
  {
    id: "cap-metabolism",
    title: "Metabolism prediction",
    body: "Predicted phase I and phase II metabolites and pathways for any compound, ranked by likelihood.",
    icon: <path d="M12 3v4m0 10v4M5 12H3m4.8-4.8L6.3 6.3m9.4 0l1.4-1.4M7.2 16.8l-1.4 1.4M12 8a4 4 0 100 8 4 4 0 000-8z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />,
  },
  {
    id: "cap-uploads",
    title: "Upload anything",
    body: "PDB, SDF, MOL, MOL2, CSV/Excel — and GC-MS PDFs decoded straight into a docking-ready compound list.",
    icon: <path d="M12 15V4m0 0L8 8m4-4l4 4M5 15v3a2 2 0 002 2h10a2 2 0 002-2v-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />,
  },
];

export default function WhyChooseUs() {
  return (
    <section id="capabilities" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-[1240px]">
        <div className="max-w-2xl">
          <Eyebrow>Capabilities</Eyebrow>
          <RevealHeading
            text="A whole discovery team, in one chat."
            highlight="in one chat."
            className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl"
          />
        </div>

        <StaggerGrid className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <StaggerItem key={f.title}>
              <div
                id={f.id}
                className="group h-full scroll-mt-28 rounded-card border border-white/[0.07] bg-card/40 p-7 transition-all duration-300 ease-expo hover:-translate-y-1 hover:border-brand/40 hover:bg-card/70"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-brand/25 bg-brand/5 text-brand transition-colors group-hover:bg-brand/10">
                  <svg viewBox="0 0 24 24" className="h-6 w-6">
                    {f.icon}
                  </svg>
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{f.body}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
