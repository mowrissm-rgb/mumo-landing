import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import MoleculeField from "./MoleculeField";
import { HERO_VIDEO } from "../config";

const ROLES = ["disease", "a target", "a molecule", "a hit"];

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);
  const [role, setRole] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setRole((r) => (r + 1) % ROLES.length), 2000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".name-reveal", { opacity: 0, y: 50, duration: 1.2, delay: 0.1 });
      tl.from(
        ".blur-in",
        { opacity: 0, filter: "blur(10px)", y: 20, duration: 1, stagger: 0.1 },
        "-=0.7"
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={root}
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* cinematic video background (same clip as the Streamlit app's intro) */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>
      {/* dark veil so text stays legible over footage */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-bg/70 via-bg/50 to-bg/85 pointer-events-none" />
      {/* living molecular network, layered over the footage */}
      <div className="absolute inset-0 z-[2] mix-blend-screen opacity-80">
        <MoleculeField className="w-full h-full" density={70} />
      </div>
      {/* accent wash + bottom fade to the next section */}
      <div
        className="absolute inset-0 z-[3] pointer-events-none"
        style={{
          background:
            "radial-gradient(900px 620px at 50% 34%, rgba(47,127,196,0.16), transparent 60%)",
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent z-[3] pointer-events-none" />

      {/* content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6">
        <div className="blur-in text-xs text-muted uppercase tracking-[0.3em] mb-8">
          Multi-agent AI · Drug discovery
        </div>

        <h1 className="name-reveal text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6">
          Discover medicine,
          <br />
          <span className="accent-text">faster than ever.</span>
        </h1>

        <p className="blur-in text-lg md:text-2xl text-text-primary/90 font-display italic mb-4">
          Name{" "}
          <span
            key={role}
            className="accent-text animate-role-fade-in inline-block not-italic font-body font-medium"
          >
            {ROLES[role]}
          </span>{" "}
          — MUMO takes it from there.
        </p>

        <p className="blur-in text-sm md:text-base text-muted max-w-xl mb-12">
          A multi-agent AI drug-discovery partner: it finds the target, scouts the
          strongest ligands, runs real molecular docking, and hands you a full
          report. From a single sentence to a validated hit.
        </p>

        <div className="blur-in inline-flex flex-wrap justify-center gap-4">
          <Link
            to="/login"
            className="group relative rounded-full text-sm px-7 py-3.5 bg-text-primary text-bg font-medium hover:scale-105 transition-transform"
          >
            <span className="absolute -inset-[2px] rounded-full gradient-ring opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
            Launch MUMO
          </Link>
          <a
            href="#pipeline"
            className="group relative rounded-full text-sm px-7 py-3.5 border-2 border-stroke bg-bg/40 backdrop-blur-md text-text-primary font-medium hover:scale-105 hover:border-transparent transition-all"
          >
            <span className="absolute -inset-[2px] rounded-full gradient-ring opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
            See how it works
          </a>
        </div>
      </div>

      {/* scroll cue */}
      <div className="relative z-10 flex flex-col items-center gap-2 pb-8 text-muted">
        <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
        <span className="relative block w-px h-10 bg-stroke overflow-hidden">
          <span className="absolute inset-0 accent-gradient animate-scroll-down" />
        </span>
      </div>
    </section>
  );
}
