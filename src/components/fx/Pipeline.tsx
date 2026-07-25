import { motion, useReducedMotion } from "framer-motion";
import { Eyebrow, RevealHeading, StaggerGrid, StaggerItem } from "./primitives";

const STEPS = [
  {
    n: "01",
    title: "Describe",
    body: "Name a disease, a target (a gene or PDB ID), or a compound. MUMO reads your intent in plain language — no forms.",
    icon: <path d="M4 6h16M4 12h10M4 18h7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" fill="none" />,
  },
  {
    n: "02",
    title: "Resolve",
    body: "It fetches the protein structure and resolves your ligands from a name, a SMILES, or an uploaded SDF / GC-MS report.",
    icon: <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" />,
  },
  {
    n: "03",
    title: "Dock",
    body: "AutoDock Vina 1.2 docks every ligand, with Vinardo and consensus rescoring so the ranking is something you can trust.",
    icon: <path d="M5 12a7 7 0 0114 0M5 12a7 7 0 0014 0M12 5v14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />,
  },
  {
    n: "04",
    title: "Analyse",
    body: "ADMET-AI, drug-likeness, ProLIF interaction fingerprints and structure validation run across the top hits.",
    icon: <path d="M4 19h16M7 16V9m5 7V5m5 11v-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" fill="none" />,
  },
  {
    n: "05",
    title: "Explain & export",
    body: "MUMO ranks the results, explains them in chat, and writes a full .docx report with 2D, 3D and network figures.",
    icon: <path d="M6 3h9l4 4v14H6zM15 3v4h4M9 13h6M9 17h6" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill="none" />,
  },
];

export default function Pipeline() {
  const reduce = useReducedMotion();
  return (
    <section id="pipeline" className="relative overflow-hidden bloom px-6 py-24 md:py-32">
      <div className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(80%_60%_at_50%_0%,#000,transparent)]" />
      <div className="relative z-10 mx-auto max-w-[1240px]">
        <div className="max-w-2xl">
          <Eyebrow>The pipeline</Eyebrow>
          <RevealHeading
            text="One conversation, the whole workflow."
            highlight="the whole workflow."
            className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl"
          />
          <p className="mt-4 text-ink-muted">
            What used to mean a dozen tools and a week of glue code, MUMO runs as one guided
            chat — from the question all the way to a report.
          </p>
        </div>

        {/* connector line + steps */}
        <div className="relative mt-16">
          <motion.div
            aria-hidden
            className="absolute left-0 top-7 hidden h-px w-full origin-left bg-gradient-to-r from-brand/60 via-brand/25 to-transparent lg:block"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          />
          <StaggerGrid className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((s) => (
              <StaggerItem key={s.n}>
                <div className="group">
                  <div className="relative flex items-center gap-3">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-brand/30 bg-base text-brand shadow-glow transition-colors group-hover:bg-brand/10">
                      <svg viewBox="0 0 24 24" className="h-6 w-6">
                        {s.icon}
                      </svg>
                    </span>
                    <span className="font-display text-sm font-semibold text-ink-muted">{s.n}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
