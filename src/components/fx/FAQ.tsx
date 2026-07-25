import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eyebrow, GhostButton, RevealHeading, cx } from "./primitives";
import { GITHUB_ISSUES } from "../../lib/links";

const QA = [
  {
    q: "What can MUMO actually do?",
    a: "Go from a disease or target to docked, scored molecules: it finds structures, resolves ligands, docks with AutoDock Vina, then runs ADMET, drug-likeness, interaction fingerprints, metabolism and structure validation — and writes it all up in a report.",
  },
  {
    q: "Do I need to install anything?",
    a: "No. MUMO runs entirely in your browser on the hosted app — RDKit, Vina, BLAST and the ML models all live server-side. Just launch it and start a conversation.",
  },
  {
    q: "What can I dock?",
    a: "Any target and any ligand. Give a gene name or PDB ID for the target, and a compound name, a SMILES, or an uploaded SDF/MOL/PDB for the ligand. MUMO attempts what you give it rather than second-guessing you.",
  },
  {
    q: "How reliable is the docking?",
    a: "Each pose is scored with Vina 1.2 and cross-checked with Vinardo and a consensus score, with reliability flagged per ligand. These are predictions to guide decisions — a fast, defensible first pass, not a wet-lab result.",
  },
  {
    q: "Is my work private?",
    a: "Yes. You sign in, and your conversations and results are saved to your own account with row-level security — your history is yours.",
  },
];

function Row({
  item,
  open,
  onClick,
  index,
}: {
  item: (typeof QA)[number];
  open: boolean;
  onClick: () => void;
  index: number;
}) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;
  return (
    <div
      className={cx(
        "rounded-card border px-5 transition-colors duration-300 md:px-6",
        open ? "border-brand/40 bg-card/50" : "border-white/[0.07] hover:border-white/20",
      )}
    >
      <button
        id={buttonId}
        onClick={onClick}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        <span className="text-base font-medium text-ink md:text-lg">{item.q}</span>
        <span className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/15">
          <span className="absolute h-0.5 w-3 bg-brand" />
          <span className={cx("absolute h-3 w-0.5 bg-brand transition-transform duration-300 ease-expo", open && "rotate-90 scale-y-0")} />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
          >
            <p className="pb-5 pr-8 text-sm leading-relaxed text-ink-muted">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <Eyebrow className="mx-auto">FAQ</Eyebrow>
          <RevealHeading
            text="Questions, answered."
            highlight="answered."
            className="mt-5 justify-center text-center font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl"
          />
        </div>
        <div className="mt-12 space-y-3">
          {QA.map((item, i) => (
            <Row
              key={i}
              index={i}
              item={item}
              open={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </div>
        {/* was "View more questions" pointing at "#" — there is no further FAQ
            page, so it now goes somewhere a question can actually be asked. */}
        <div className="mt-8 flex justify-center">
          <GhostButton href={GITHUB_ISSUES} arrow>
            Ask a question on GitHub
          </GhostButton>
        </div>
      </div>
    </section>
  );
}
