import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { HERO_VIDEO } from "../../config";

export type BackgroundVariant = "footage" | "molecular" | "aurora";

/* A — FOOTAGE: MUMO's own cinematic clip, veiled and tinted into the palette. */
export function FootageBackground() {
  const reduce = useReducedMotion();
  return (
    <>
      {!reduce && (
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-[0.55] saturate-[0.7]"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-base/70 via-base/55 to-base/95" />
      <div className="absolute inset-0 mix-blend-screen bg-[radial-gradient(900px_620px_at_50%_36%,rgba(74,222,128,0.13),transparent_62%)]" />
    </>
  );
}

/* B — MOLECULAR FIELD: drifting atoms that bond when they come close. */
export function MolecularField({ density = 58 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const BRAND = "74, 222, 128";
    const LINK = 138;
    let w = 0, h = 0, raf = 0, running = true;
    type Atom = { x: number; y: number; vx: number; vy: number; r: number };
    let atoms: Atom[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      w = parent?.clientWidth ?? window.innerWidth;
      h = parent?.clientHeight ?? window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(18, Math.min(density, Math.round((w * h) / 24000)));
      atoms = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 1 + Math.random() * 2.2,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const a of atoms) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < -20) a.x = w + 20;
        if (a.x > w + 20) a.x = -20;
        if (a.y < -20) a.y = h + 20;
        if (a.y > h + 20) a.y = -20;
      }
      for (let i = 0; i < atoms.length; i++) {
        for (let j = i + 1; j < atoms.length; j++) {
          const a = atoms[i], b = atoms[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d >= LINK) continue;
          const t = 1 - d / LINK;
          ctx.strokeStyle = `rgba(${BRAND}, ${t * 0.34})`;
          ctx.lineWidth = t * 1.1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      for (const a of atoms) {
        const g = ctx.createRadialGradient(a.x, a.y, 0, a.x, a.y, a.r * 5);
        g.addColorStop(0, `rgba(${BRAND}, 0.55)`);
        g.addColorStop(1, `rgba(${BRAND}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r * 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(225, 255, 238, 0.9)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r * 0.62, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      draw();
      if (running) raf = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reduce && !running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw();
    });
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    resize();
    if (reduce) draw();
    else raf = requestAnimationFrame(tick);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density, reduce]);

  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(900px_600px_at_50%_34%,rgba(74,222,128,0.12),transparent_64%)]" />
      <canvas
        ref={ref}
        aria-hidden
        className="absolute inset-0 h-full w-full [mask-image:radial-gradient(85%_75%_at_50%_45%,#000_35%,transparent)]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base" />
    </>
  );
}

/* C — AURORA: three slow mint/teal light masses behind a fine grain. */
const BLOBS = [
  { c: "rgba(74,222,128,0.20)", size: "58vw", from: { x: "-18%", y: "-12%" }, to: { x: "12%", y: "8%" }, dur: 19 },
  { c: "rgba(23,121,118,0.28)", size: "46vw", from: { x: "28%", y: "16%" }, to: { x: "-8%", y: "-6%" }, dur: 24 },
  { c: "rgba(115,225,120,0.14)", size: "38vw", from: { x: "6%", y: "22%" }, to: { x: "22%", y: "-10%" }, dur: 31 },
];

export function AuroraField() {
  const reduce = useReducedMotion();
  return (
    <>
      {BLOBS.map((b, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 top-1/3 rounded-full blur-[90px]"
          style={{
            width: b.size,
            height: b.size,
            background: `radial-gradient(circle, ${b.c}, transparent 68%)`,
          }}
          initial={{ x: b.from.x, y: b.from.y }}
          animate={
            reduce
              ? { x: b.from.x, y: b.from.y }
              : { x: [b.from.x, b.to.x, b.from.x], y: [b.from.y, b.to.y, b.from.y] }
          }
          transition={{ duration: b.dur, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div
        className="absolute inset-0 opacity-[0.16] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-base/40 via-transparent to-base" />
    </>
  );
}

export function HeroBackdrop({ variant }: { variant: BackgroundVariant }) {
  if (variant === "footage") return <FootageBackground />;
  if (variant === "aurora") return <AuroraField />;
  return <MolecularField />;
}
