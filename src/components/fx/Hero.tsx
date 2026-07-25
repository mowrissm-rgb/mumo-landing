import { useMemo, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { CTAPair, Eyebrow, RevealHeading, cx } from "./primitives";
import { HeroBackdrop, type BackgroundVariant } from "./backgrounds";

/** Which hero backdrop ships. Swap this one value to change the site —
 *  "footage" | "molecular" | "aurora" are all implemented in ./backgrounds. */
export const DEFAULT_HERO_BG: BackgroundVariant = "footage";

/* shared foreground decoration, layered over whichever backdrop is chosen */
function HeroBackground({ variant }: { variant: BackgroundVariant }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yNear = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const yFar = useTransform(scrollYProgress, [0, 1], [0, 70]);

  const dots = useMemo(
    () =>
      Array.from({ length: 46 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 8,
        dur: Math.random() * 8 + 8,
        op: Math.random() * 0.5 + 0.15,
      })),
    [],
  );

  const numbers = useMemo(
    () => ["−8.4", "kcal/mol", "QED 0.82", "EGFR", "6LU7", "pKi 7.2", "IC₅₀", "ΔG"],
    [],
  );

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* the swappable part — each variant brings its own glow */}
      <HeroBackdrop variant={variant} />
      {/* faint grid */}
      <div className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(75%_60%_at_50%_40%,#000,transparent)]" />

      {/* slow wireframe rings */}
      <div className="absolute -right-24 top-24 h-[420px] w-[420px] rounded-full border border-brand/10 animate-spin-slower" />
      <div className="absolute -left-32 bottom-4 h-[340px] w-[340px] rotate-45 border border-white/[0.05] animate-spin-slower" style={{ animationDirection: "reverse" }} />

      {/* parallax particle field — the molecular backdrop draws its own atoms,
          so adding these on top of it just makes the field look noisy */}
      <motion.div
        className={cx("absolute inset-0", variant === "molecular" && "hidden")}
        style={{ y: reduce ? 0 : yNear }}
      >
        {dots.map((d, i) => (
          <span
            key={i}
            className={cx("absolute rounded-full bg-brand", !reduce && "animate-drift")}
            style={{
              left: `${d.left}%`,
              top: `${d.top}%`,
              width: d.size,
              height: d.size,
              opacity: d.op,
              animationDelay: `${d.delay}s`,
              animationDuration: `${d.dur}s`,
            }}
          />
        ))}
      </motion.div>

      {/* parallax floating numbers */}
      <motion.div className="absolute inset-0" style={{ y: reduce ? 0 : yFar }}>
        {numbers.map((n, i) => (
          <span
            key={n}
            className="absolute font-display text-sm font-medium text-white/[0.06]"
            style={{ left: `${(i * 37 + 8) % 92}%`, top: `${(i * 53 + 12) % 88}%` }}
          >
            {n}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function Callout({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 text-sm text-ink-muted">
      <span className="grid h-8 w-8 place-items-center rounded-full border border-brand/25 bg-brand/5 text-brand">
        {icon}
      </span>
      {children}
    </div>
  );
}

export default function Hero({ variant = DEFAULT_HERO_BG }: { variant?: BackgroundVariant }) {
  return (
    <section id="top" className="relative flex min-h-screen items-center px-6 pt-28">
      <HeroBackground variant={variant} />

      <div className="relative z-10 mx-auto w-full max-w-[1240px]">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Eyebrow>Multi-agent AI drug discovery</Eyebrow>
          </motion.div>

          <RevealHeading
            as="h1"
            text="From a disease"
            className="mt-6 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-ink md:text-7xl"
          />
          <RevealHeading
            as="h1"
            text="to a docked molecule."
            highlight="docked molecule."
            className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-ink md:text-7xl"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-ink-muted md:text-lg"
          >
            MUMO is a conversational team of AI agents that takes you from a target or a
            disease to a scored, docked pose — docking, ADMET, interactions and a full
            report, all in one chat. Any target, any ligand. Free to run.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="mt-8 flex flex-wrap gap-x-7 gap-y-3"
          >
            <Callout icon={<Bolt />}>AutoDock Vina 1.2</Callout>
            <Callout icon={<Clock />}>ADMET-AI predictions</Callout>
            <Callout icon={<Chart />}>Free &amp; open</Callout>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.62, duration: 0.7 }}
          >
            <CTAPair className="mt-10" />
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <a
        href="#stats"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-ink-muted md:flex"
      >
        Scroll to explore
        <svg viewBox="0 0 24 24" className="h-4 w-4 animate-bounce-arrow text-brand" fill="none">
          <path d="M12 5v14M6 13l6 6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}

/* callout icons */
function Bolt() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
function Clock() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
function Chart() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <path d="M4 19h16M7 16V9m5 7V5m5 11v-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
