import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import MoleculeField from "./MoleculeField";
import { HERO_VIDEO } from "../config";

export default function Footer() {
  const marquee = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(marquee.current, {
        xPercent: -50,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  const phrase = "FROM DISEASE TO DOCKED MOLECULE · ";

  return (
    <footer id="launch" className="relative bg-bg pt-16 md:pt-24 pb-8 md:pb-12 overflow-hidden">
      {/* same cinematic clip as the hero, flipped — matching the Streamlit footer treatment */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0 scale-y-[-1] opacity-70"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>
      <div className="absolute inset-0 z-0 bg-bg/75" />
      {/* molecular backdrop, dimmed */}
      <div className="absolute inset-0 z-[1] opacity-40 mix-blend-screen">
        <MoleculeField className="w-full h-full" density={46} interactive={false} />
      </div>

      {/* marquee */}
      <div className="relative z-10 overflow-hidden py-6 border-y border-stroke mb-16">
        <div ref={marquee} className="flex whitespace-nowrap will-change-transform">
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="font-display italic text-3xl md:text-5xl text-text-primary/80 px-4"
            >
              {phrase}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="relative z-10 max-w-[900px] mx-auto px-6 text-center">
        <div className="text-xs text-muted uppercase tracking-[0.3em] mb-6">Begin</div>
        <h2 className="font-display italic text-4xl md:text-6xl lg:text-7xl leading-[0.95] text-text-primary mb-6">
          Start your journey into <span className="accent-text">drug discovery.</span>
        </h2>
        <p className="text-muted max-w-md mx-auto mb-10">
          Create an account or log in, then just start talking. MUMO takes it from
          there.
        </p>
        <Link
          to="/login"
          className="group relative inline-flex items-center gap-2 rounded-full text-sm px-8 py-4 bg-text-primary text-bg font-medium hover:scale-105 transition-transform"
        >
          <span className="absolute -inset-[2px] rounded-full gradient-ring opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
          Launch MUMO <span>↗</span>
        </Link>
      </div>

      {/* footer bar */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 mt-20 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-stroke pt-8">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-display italic text-lg accent-text">mumo</span>
          <span className="text-muted">© 2026</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-soft" />
          Available — early access
        </div>
      </div>
    </footer>
  );
}
