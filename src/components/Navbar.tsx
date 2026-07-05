import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const LINKS = ["Platform", "Pipeline"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Platform");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
      <nav
        className={`inline-flex items-center rounded-full backdrop-blur-md border border-stroke bg-surface/80 px-2 py-2 transition-shadow ${
          scrolled ? "shadow-lg shadow-[0_10px_30px_-10px_rgba(47,127,196,0.3)]" : ""
        }`}
      >
        {/* logo */}
        <a
          href="#top"
          className="group relative w-9 h-9 rounded-full grid place-items-center accent-gradient transition-transform hover:scale-110"
          aria-label="MUMO home"
        >
          <span className="absolute inset-[1.6px] rounded-full bg-bg grid place-items-center">
            <span className="font-display italic text-[13px] accent-text">mu</span>
          </span>
        </a>

        <span className="w-px h-5 bg-stroke mx-1 hidden sm:block" />

        {LINKS.map((l) => (
          <button
            key={l}
            onClick={() => setActive(l)}
            className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors ${
              active === l
                ? "text-text-primary bg-stroke/60"
                : "text-muted hover:text-text-primary hover:bg-stroke/50"
            }`}
          >
            {l}
          </button>
        ))}

        <span className="w-px h-5 bg-stroke mx-1 hidden sm:block" />

        {/* Launch app button with animated gradient ring on hover */}
        <Link
          to="/login"
          className="group relative text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2"
        >
          <span className="absolute -inset-[2px] rounded-full gradient-ring opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="relative flex items-center gap-1 bg-surface rounded-full backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 -mx-3 sm:-mx-4 -my-1.5 sm:-my-2 text-text-primary">
            Launch app <span className="text-[0.9em]">↗</span>
          </span>
        </Link>
      </nav>
    </div>
  );
}
