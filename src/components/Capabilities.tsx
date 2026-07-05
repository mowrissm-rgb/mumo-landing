import { motion } from "framer-motion";
import {
  NetworkMolecule,
  RingMolecule,
  DockingMolecule,
  HelixMolecule,
} from "../lib/MoleculeArt";

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: [0.25, 0.1, 0.25, 1] as const },
  viewport: { once: true, margin: "-80px" },
};

const CARDS = [
  {
    tag: "01 — Target",
    title: "Target Finder",
    body: "Give MUMO a disease and it pinpoints the most relevant protein target, backed by curated human genetics — no need to know the gene yourself.",
    chips: ["Disease → gene", "Open Targets", "Ranked"],
    Art: NetworkMolecule,
    span: "md:col-span-7",
  },
  {
    tag: "02 — Ligands",
    title: "Ligand Scout",
    body: "It scouts the strongest known binders from millions of bioactive molecules — or takes the exact compound you name — and screens them for drug-likeness.",
    chips: ["ChEMBL", "SMILES", "Drug-likeness"],
    Art: RingMolecule,
    span: "md:col-span-5",
  },
  {
    tag: "03 — Docking",
    title: "Molecular Docking",
    body: "Real physics-based docking with reproducible scoring, interaction maps and a 3D pose — the same result you'd get from a wet-lab computational pipeline.",
    chips: ["AutoDock Vina", "3D pose", "Validated"],
    Art: DockingMolecule,
    span: "md:col-span-5",
  },
  {
    tag: "04 — Report",
    title: "One full report",
    body: "Every run ends in a clean, shareable report: the target rationale, the shortlist, docking scores and poses — from a single sentence to a decision.",
    chips: ["Reproducible", "Shareable", "End-to-end"],
    Art: HelixMolecule,
    span: "md:col-span-7",
  },
];

export default function Capabilities() {
  return (
    <section id="platform" className="relative bg-bg py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div {...reveal} className="mb-14">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-stroke" />
            <span className="text-xs text-muted uppercase tracking-[0.3em]">
              What MUMO does
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-display italic leading-[0.95] text-text-primary max-w-[14ch]">
            Drug discovery, <span className="accent-text">evolved.</span>
          </h2>
          <p className="mt-5 text-muted max-w-md">
            Four agents, one conversation. Each does a job a discovery team would —
            then hands off to the next.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {CARDS.map((c, i) => {
            const Art = c.Art;
            return (
              <motion.div
                key={c.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.08 }}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-7 md:p-8 min-h-[300px] flex flex-col ${c.span}`}
              >
                {/* molecular art, floats top-right */}
                <div className="pointer-events-none absolute -right-8 -top-6 w-56 h-56 opacity-70 group-hover:opacity-100 transition-opacity animate-float">
                  <Art className="w-full h-full" />
                </div>
                {/* warm hover wash */}
                <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: "radial-gradient(400px 300px at 80% 0%, rgba(47,127,196,0.10), transparent 70%)" }}
                />

                <div className="relative text-xs text-muted uppercase tracking-[0.2em]">
                  {c.tag}
                </div>
                <div className="flex-1" />
                <h3 className="relative font-display italic text-3xl md:text-4xl text-text-primary mb-3">
                  {c.title}
                </h3>
                <p className="relative text-sm text-muted leading-relaxed max-w-[42ch] mb-5">
                  {c.body}
                </p>
                <div className="relative flex flex-wrap gap-2">
                  {c.chips.map((chip) => (
                    <span
                      key={chip}
                      className="text-[11px] text-text-primary/80 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
