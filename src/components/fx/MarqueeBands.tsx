import { Marquee, cx } from "./primitives";

function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cx("h-5 w-5 shrink-0", className)} fill="currentColor" aria-hidden>
      <path d="M12 0c.6 6 5.4 10.8 12 12-6.6 1.2-11.4 6-12 12-.6-6-5.4-10.8-12-12C6.6 10.8 11.4 6 12 0z" />
    </svg>
  );
}

function Band({
  phrase,
  direction = "left",
  accent = false,
}: {
  phrase: string;
  direction?: "left" | "right";
  accent?: boolean;
}) {
  return (
    <Marquee direction={direction} fade className="py-6">
      <div className="flex items-center gap-8 pr-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-8">
            <span
              className={cx(
                "whitespace-nowrap font-display text-3xl font-medium tracking-tight md:text-5xl",
                accent ? "text-glow" : i % 2 === 0 ? "text-ink" : "text-ink-muted",
              )}
            >
              {phrase}
            </span>
            <Star className={accent ? "text-brand" : "text-brand/60"} />
          </div>
        ))}
      </div>
    </Marquee>
  );
}

export default function MarqueeBands() {
  return (
    <div className="relative overflow-hidden border-y border-white/[0.05] bg-surface/40 py-8">
      <Band phrase="From a disease to a docked molecule" direction="left" />
      <Band phrase="Dock · ADMET · interactions · metabolism · reports" direction="right" accent />
      <Band phrase="Conversational, multi-agent, and free to run" direction="left" />
    </div>
  );
}
