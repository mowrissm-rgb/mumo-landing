import { useEffect, useRef } from "react";

/**
 * A warm, drifting molecular field rendered on canvas: glowing "atoms"
 * connected by "bonds" when they come near each other — a living molecular
 * network. Reacts subtly to the mouse for depth. This is the cinematic,
 * always-loads, perfectly-warm alternative to a stock video background.
 */
type Props = {
  density?: number;
  className?: string;
  interactive?: boolean;
};

export default function MoleculeField({
  density = 64,
  className = "",
  interactive = true,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };

    type Atom = { x: number; y: number; vx: number; vy: number; r: number };
    let atoms: Atom[] = [];

    const warmA = "111, 184, 236"; // light sky blue
    const warmB = "47, 127, 196"; // medium blue

    const resize = () => {
      const parent = canvas.parentElement;
      w = parent ? parent.clientWidth : window.innerWidth;
      h = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(24, Math.round((w * h) / 26000));
      const target = Math.min(density, count);
      atoms = Array.from({ length: target }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: 1.2 + Math.random() * 2.6,
      }));
    };

    const LINK = 132;
    let raf = 0;

    const tick = () => {
      ctx.clearRect(0, 0, w, h);

      for (const a of atoms) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        // gentle mouse attraction
        if (interactive) {
          const dx = mouse.x - a.x;
          const dy = mouse.y - a.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 26000) {
            a.vx += (dx / 9000) * 0.18;
            a.vy += (dy / 9000) * 0.18;
          }
        }
        a.vx *= 0.995;
        a.vy *= 0.995;
      }

      // bonds
      for (let i = 0; i < atoms.length; i++) {
        for (let j = i + 1; j < atoms.length; j++) {
          const a = atoms[i];
          const b = atoms[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK) {
            const t = 1 - dist / LINK;
            ctx.strokeStyle = `rgba(${warmA}, ${t * 0.55})`;
            ctx.lineWidth = t * 1.1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // atoms (glowing)
      for (const a of atoms) {
        const g = ctx.createRadialGradient(a.x, a.y, 0, a.x, a.y, a.r * 4);
        g.addColorStop(0, `rgba(${warmB}, 0.95)`);
        g.addColorStop(0.4, `rgba(${warmA}, 0.55)`);
        g.addColorStop(1, `rgba(${warmA}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r * 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(224, 242, 255, 0.95)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    tick();
    window.addEventListener("resize", resize);
    if (interactive) {
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseout", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
    };
  }, [density, interactive]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
