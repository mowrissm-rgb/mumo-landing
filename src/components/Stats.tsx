import { motion } from "framer-motion";

const STATS = [
  { k: "4", l: "AI agents in the loop" },
  { k: "10⁶+", l: "Bioactive molecules screened" },
  { k: "1", l: "Sentence to a docked hit" },
];

export default function Stats() {
  return (
    <section className="relative bg-bg py-16 md:py-24">
      <div className="max-w-[1000px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
        {STATS.map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            viewport={{ once: true, margin: "-60px" }}
            className="text-center"
          >
            <div className="font-display italic text-6xl md:text-7xl accent-text leading-none mb-3">
              {s.k}
            </div>
            <div className="text-sm text-muted uppercase tracking-[0.2em]">{s.l}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
