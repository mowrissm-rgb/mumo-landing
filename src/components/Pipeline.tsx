import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    n: "01",
    t: "Describe",
    d: "Type a disease, a target, or a molecule in plain language. No gene IDs, no SMILES required.",
  },
  {
    n: "02",
    t: "Find the target",
    d: "MUMO maps your disease to the most relevant protein target using curated human genetics, and ranks the candidates.",
  },
  {
    n: "03",
    t: "Scout ligands",
    d: "It pulls the strongest known binders from millions of bioactive compounds and screens them for drug-likeness.",
  },
  {
    n: "04",
    t: "Dock & report",
    d: "Real physics-based docking produces scored 3D poses — delivered as one clean, reproducible report.",
  },
];

export default function Pipeline() {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 60%",
            end: "bottom 70%",
            scrub: true,
          },
        }
      );
      gsap.utils.toArray<HTMLElement>(".pstep").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 40,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 82%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="pipeline" className="relative bg-bg py-20 md:py-28">
      <div className="max-w-[1000px] mx-auto px-6 md:px-10">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-stroke" />
          <span className="text-xs text-muted uppercase tracking-[0.3em]">
            How it works
          </span>
        </div>
        <h2 className="text-4xl md:text-6xl font-display italic leading-[0.95] text-text-primary mb-16 max-w-[16ch]">
          A sentence in. <span className="accent-text">A hit out.</span>
        </h2>

        <div ref={root} className="relative pl-10 md:pl-16">
          {/* rail */}
          <div className="absolute left-[14px] md:left-[22px] top-2 bottom-2 w-px bg-stroke" />
          <div
            ref={line}
            className="absolute left-[14px] md:left-[22px] top-2 bottom-2 w-px accent-gradient origin-top"
          />

          <div className="flex flex-col gap-12 md:gap-16">
            {STEPS.map((s) => (
              <div key={s.n} className="pstep relative">
                <span className="absolute -left-10 md:-left-16 top-0 grid place-items-center w-7 h-7 md:w-11 md:h-11 rounded-full bg-surface border border-stroke shadow-sm text-[10px] md:text-xs font-display italic accent-text">
                  {s.n}
                </span>
                <h3 className="font-display italic text-2xl md:text-3xl text-text-primary mb-2">
                  {s.t}
                </h3>
                <p className="text-sm md:text-base text-muted max-w-[52ch]">
                  {s.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
