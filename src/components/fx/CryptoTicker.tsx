import { Marquee, cx } from "./primitives";

type Dock = { lig: string; target: string; dg: number };

const ROW_A: Dock[] = [
  { lig: "Quercetin", target: "EGFR", dg: -8.4 },
  { lig: "Imatinib", target: "ABL1", dg: -9.2 },
  { lig: "Aspirin", target: "COX-2", dg: -7.1 },
  { lig: "Curcumin", target: "NF-κB", dg: -6.8 },
  { lig: "Luteolin", target: "BRAF", dg: -8.0 },
  { lig: "Resveratrol", target: "SIRT1", dg: -7.6 },
];
const ROW_B: Dock[] = [
  { lig: "Genistein", target: "ERβ", dg: -8.1 },
  { lig: "Baicalein", target: "3CLpro", dg: -7.9 },
  { lig: "Metformin", target: "AMPK", dg: -5.9 },
  { lig: "Apigenin", target: "CK2", dg: -7.4 },
  { lig: "EGCG", target: "DNMT1", dg: -8.3 },
  { lig: "Caffeine", target: "A2A", dg: -6.2 },
];

function Pill({ d }: { d: Dock }) {
  const strong = d.dg <= -8;
  return (
    <div className="mx-2 flex items-center gap-3 rounded-pill border border-white/[0.07] bg-card/60 py-2 pl-4 pr-2">
      <div className="leading-tight">
        <div className="text-xs text-ink-muted">
          {d.lig} <span className="text-brand/70">→</span> {d.target}
        </div>
        <div className="text-sm font-medium text-ink tabular-nums">{d.dg.toFixed(1)} kcal/mol</div>
      </div>
      <span
        className={cx(
          "rounded-md px-2 py-0.5 text-[11px] font-semibold",
          strong ? "bg-up/10 text-up" : "bg-accent-gold/10 text-accent-gold",
        )}
      >
        {strong ? "strong" : "moderate"}
      </span>
    </div>
  );
}

export default function DockingTicker() {
  return (
    <div className="relative space-y-3 py-8">
      <Marquee direction="left">
        <div className="flex">
          {ROW_A.map((d) => (
            <Pill key={d.lig} d={d} />
          ))}
        </div>
      </Marquee>
      <Marquee direction="right">
        <div className="flex">
          {ROW_B.map((d) => (
            <Pill key={d.lig} d={d} />
          ))}
        </div>
      </Marquee>
    </div>
  );
}
