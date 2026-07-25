import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowCircle, cx } from "./primitives";
import { ROUTES, SECTIONS } from "../../lib/links";

// "How it works" used to sit here too, pointing at #pipeline — the same
// destination as "Pipeline". Two nav items scrolling to one section reads as
// broken, so the duplicate is gone.
const LINKS = [
  { label: "Pipeline", href: SECTIONS.pipeline },
  { label: "Capabilities", href: SECTIONS.capabilities },
  { label: "FAQ", href: SECTIONS.faq },
];

const Mark = () => (
  <>
    <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-brand text-base shadow-glow">
      {/* molecule glyph — three bonded atoms */}
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
        <circle cx="6" cy="17" r="2.4" fill="currentColor" />
        <circle cx="18" cy="15" r="2.4" fill="currentColor" />
        <circle cx="12" cy="6" r="2.4" fill="currentColor" />
        <path d="M7.6 15.2L10.7 8M13.4 7.2l3.1 6M8 16.4l7.8-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </span>
    <span className="text-lg font-semibold tracking-tight text-ink">MUMO</span>
  </>
);

/**
 * On the landing page the logo scrolls back to the hero; anywhere else
 * (/login) it has to actually navigate home, which a bare "#top" would not do.
 */
export function Logo({ className = "" }: { className?: string }) {
  const onLanding = useLocation().pathname === ROUTES.home;
  const cls = cx("flex items-center gap-2.5", className);

  return onLanding ? (
    <a href={SECTIONS.top} className={cls} aria-label="MUMO — back to top">
      <Mark />
    </a>
  ) : (
    <Link to={ROUTES.home} className={cls} aria-label="MUMO — back to home">
      <Mark />
    </Link>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cx(
          "mx-auto flex max-w-[1320px] items-center justify-between px-6 transition-all duration-300 ease-expo",
          scrolled
            ? "my-2.5 rounded-pill border border-white/[0.06] bg-base/70 py-2.5 backdrop-blur-xl md:my-3"
            : "py-5",
        )}
      >
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="link-wipe text-sm font-medium text-ink-muted transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            to={ROUTES.login}
            className="link-wipe px-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
          >
            Sign in
          </Link>
          <Link
            to={ROUTES.login}
            className="group inline-flex items-center gap-3 rounded-pill bg-ink py-1.5 pl-5 pr-1.5 text-sm font-semibold text-base transition-all duration-300 ease-expo hover:shadow-glow-lg"
          >
            <span>Launch MUMO</span>
            <ArrowCircle />
          </Link>
        </div>

        {/* mobile toggle */}
        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <div className="space-y-1.5">
            <span className={cx("block h-0.5 w-5 bg-ink transition-transform", open && "translate-y-2 rotate-45")} />
            <span className={cx("block h-0.5 w-5 bg-ink transition-opacity", open && "opacity-0")} />
            <span className={cx("block h-0.5 w-5 bg-ink transition-transform", open && "-translate-y-2 -rotate-45")} />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            id="mobile-menu"
            className="mx-4 mt-1 rounded-card border border-white/10 bg-surface/95 p-4 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-muted hover:bg-white/5 hover:text-ink"
                >
                  {l.label}
                </a>
              ))}
              <Link
                to={ROUTES.login}
                onClick={() => setOpen(false)}
                className="mt-2 rounded-pill bg-brand px-5 py-3 text-center text-sm font-semibold text-base"
              >
                Launch MUMO
              </Link>
              <Link
                to={ROUTES.login}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-center text-sm font-medium text-ink-muted hover:text-ink"
              >
                Sign in
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
