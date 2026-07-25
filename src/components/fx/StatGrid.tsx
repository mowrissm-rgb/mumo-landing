import { CountUp, Reveal } from "./primitives";

const STATS = [
  { value: 10, suffix: "+", label: "Specialised AI agents in the pipeline" },
  { value: 6, suffix: "", label: "Analysis engines: dock, ADMET, BLAST, more" },
  { value: 200, suffix: "K+", label: "Protein structures searchable" },
  { value: 100, suffix: "%", label: "Free & open — nothing to install" },
];

export default function StatGrid() {
  return (
    <section id="stats" className="relative border-y border-white/[0.06] px-6 py-16">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.08}
            className="relative px-2 md:px-6 [&:not(:first-child)]:md:border-l [&:not(:first-child)]:md:border-white/[0.06]"
          >
            <div className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              <CountUp value={s.value} suffix={s.suffix} />
            </div>
            <p className="mt-2 text-sm leading-snug text-ink-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
