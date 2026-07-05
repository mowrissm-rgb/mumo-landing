/**
 * Crisp, warm SVG molecular artwork used across the bento grid and gallery.
 * All strokes/fills use the warm accent stops so everything stays on-palette.
 * These read as genuine molecular structures (rings, helices, docking poses,
 * networks) rather than generic decoration.
 */
import type { CSSProperties } from "react";

const W1 = "#6fb8ec";
const W2 = "#2f7fc4";

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`g-${id}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={W1} />
        <stop offset="1" stopColor={W2} />
      </linearGradient>
      <radialGradient id={`atom-${id}`} cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor="#eaf5ff" />
        <stop offset="0.45" stopColor={W1} />
        <stop offset="1" stopColor={W2} />
      </radialGradient>
      <filter id={`glow-${id}`} x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="3.4" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}

type ArtProps = { className?: string; style?: CSSProperties };

/** Hexagonal aromatic ring system (drug-like scaffold). */
export function RingMolecule({ className, style }: ArtProps) {
  const id = "ring";
  const cx = 150;
  const cy = 150;
  const R = 62;
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  });
  // fused second ring
  const pts2 = pts.map(([x, y]) => [x + 96, y - 6]);
  return (
    <svg viewBox="0 0 300 300" className={className} style={style}>
      <Defs id={id} />
      {[pts, pts2].map((ring, ri) => (
        <g key={ri} filter={`url(#glow-${id})`}>
          {ring.map((p, i) => {
            const q = ring[(i + 1) % 6];
            return (
              <line
                key={i}
                x1={p[0]}
                y1={p[1]}
                x2={q[0]}
                y2={q[1]}
                stroke={`url(#g-${id})`}
                strokeWidth={i % 2 === 0 ? 5 : 2.4}
                strokeLinecap="round"
              />
            );
          })}
        </g>
      ))}
      {[...pts, ...pts2].map((p, i) => (
        <circle
          key={i}
          cx={p[0]}
          cy={p[1]}
          r={7}
          fill={`url(#atom-${id})`}
          filter={`url(#glow-${id})`}
        />
      ))}
    </svg>
  );
}

/** DNA double helix. */
export function HelixMolecule({ className, style }: ArtProps) {
  const id = "helix";
  const turns = 3.2;
  const n = 26;
  const amp = 52;
  const midX = 150;
  const top = 24;
  const bottom = 276;
  const rows = Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    const y = top + t * (bottom - top);
    const phase = t * Math.PI * 2 * turns;
    const x1 = midX + Math.sin(phase) * amp;
    const x2 = midX + Math.sin(phase + Math.PI) * amp;
    return { y, x1, x2, front: Math.cos(phase) > 0 };
  });
  return (
    <svg viewBox="0 0 300 300" className={className} style={style}>
      <Defs id={id} />
      <polyline
        points={rows.map((r) => `${r.x1},${r.y}`).join(" ")}
        fill="none"
        stroke={`url(#g-${id})`}
        strokeWidth="3.4"
        strokeLinecap="round"
        filter={`url(#glow-${id})`}
      />
      <polyline
        points={rows.map((r) => `${r.x2},${r.y}`).join(" ")}
        fill="none"
        stroke={W2}
        strokeWidth="3.4"
        strokeLinecap="round"
        opacity="0.8"
      />
      {rows.map((r, i) =>
        i % 2 === 0 ? (
          <line
            key={i}
            x1={r.x1}
            y1={r.y}
            x2={r.x2}
            y2={r.y}
            stroke={W1}
            strokeWidth={r.front ? 2.6 : 1.2}
            opacity={r.front ? 0.7 : 0.3}
          />
        ) : null
      )}
      {rows.map((r, i) => (
        <g key={"a" + i}>
          <circle cx={r.x1} cy={r.y} r={r.front ? 5.5 : 3.5} fill={`url(#atom-${id})`} />
          <circle cx={r.x2} cy={r.y} r={r.front ? 3.5 : 5.5} fill={`url(#atom-${id})`} />
        </g>
      ))}
    </svg>
  );
}

/** A ligand docked into a protein pocket (schematic docking pose). */
export function DockingMolecule({ className, style }: ArtProps) {
  const id = "dock";
  // pocket as a C-shaped cluster of residue blobs
  const pocket = Array.from({ length: 12 }, (_, i) => {
    const a = -Math.PI * 0.62 + (i / 11) * Math.PI * 1.24;
    const R = 108;
    return [150 + R * Math.cos(a), 150 + R * Math.sin(a)];
  });
  const ligand = [
    [140, 150],
    [166, 138],
    [176, 162],
    [154, 176],
  ];
  return (
    <svg viewBox="0 0 300 300" className={className} style={style}>
      <Defs id={id} />
      {/* pocket surface */}
      <path
        d={`M ${pocket.map((p) => p.join(" ")).join(" L ")}`}
        fill="none"
        stroke={`url(#g-${id})`}
        strokeWidth="14"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.22"
      />
      {pocket.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={11} fill={W2} opacity="0.28" />
      ))}
      {/* ligand */}
      <g filter={`url(#glow-${id})`}>
        {ligand.map((p, i) => {
          const q = ligand[(i + 1) % ligand.length];
          return (
            <line
              key={i}
              x1={p[0]}
              y1={p[1]}
              x2={q[0]}
              y2={q[1]}
              stroke={`url(#g-${id})`}
              strokeWidth="5"
              strokeLinecap="round"
            />
          );
        })}
        {ligand.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={8} fill={`url(#atom-${id})`} />
        ))}
      </g>
      {/* binding hint lines */}
      {[pocket[3], pocket[6], pocket[9]].map((p, i) => (
        <line
          key={"b" + i}
          x1={p[0]}
          y1={p[1]}
          x2={ligand[i % ligand.length][0]}
          y2={ligand[i % ligand.length][1]}
          stroke={W1}
          strokeWidth="1.4"
          strokeDasharray="3 4"
          opacity="0.6"
        />
      ))}
    </svg>
  );
}

/** Molecular network / target constellation. */
export function NetworkMolecule({ className, style }: ArtProps) {
  const id = "net";
  const nodes = [
    [150, 60],
    [90, 120],
    [210, 120],
    [60, 200],
    [150, 170],
    [240, 200],
    [110, 250],
    [200, 250],
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [1, 4],
    [2, 4],
    [1, 3],
    [2, 5],
    [4, 6],
    [4, 7],
    [3, 6],
    [5, 7],
  ];
  return (
    <svg viewBox="0 0 300 300" className={className} style={style}>
      <Defs id={id} />
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke={`url(#g-${id})`}
          strokeWidth="2.2"
          opacity="0.6"
        />
      ))}
      {nodes.map((p, i) => (
        <circle
          key={i}
          cx={p[0]}
          cy={p[1]}
          r={i === 0 || i === 4 ? 12 : 7}
          fill={`url(#atom-${id})`}
          filter={`url(#glow-${id})`}
        />
      ))}
    </svg>
  );
}
