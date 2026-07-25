import { CTAPair, RevealHeading, SmartLink, cx } from "./primitives";
import { Logo } from "./Nav";
import {
  CAPABILITIES,
  GITHUB_ISSUES,
  GITHUB_REPO,
  HUGGINGFACE_SPACE,
  ROUTES,
  SECTIONS,
} from "../../lib/links";

// Every entry points at something real. "Reports", "Roadmap" and "Privacy"
// used to sit here with href="#" and no page behind them, so they're gone
// rather than shipped as dead links.
const COLS = [
  {
    title: "Platform",
    links: [
      { label: "Docking", href: CAPABILITIES.docking },
      { label: "ADMET & drug-likeness", href: CAPABILITIES.admet },
      { label: "BLAST similarity", href: CAPABILITIES.blast },
      { label: "Interaction maps", href: CAPABILITIES.interactions },
      { label: "Metabolism", href: CAPABILITIES.metabolism },
      { label: "File uploads", href: CAPABILITIES.uploads },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "The pipeline", href: SECTIONS.pipeline },
      { label: "Capabilities", href: SECTIONS.capabilities },
      { label: "FAQ", href: SECTIONS.faq },
      { label: "Launch MUMO", href: ROUTES.login },
    ],
  },
  {
    title: "About",
    links: [
      { label: "What is MUMO", href: SECTIONS.top },
      { label: "Built with open source", href: GITHUB_REPO },
      { label: "Live app on Hugging Face", href: HUGGINGFACE_SPACE },
      { label: "Contact", href: GITHUB_ISSUES },
    ],
  },
];

function Social({ children, label, href }: { children: React.ReactNode; label: string; href: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer noopener"
      className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ink-muted transition-all hover:border-brand/50 hover:text-brand"
    >
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Join / launch CTA band */}
      <div className="px-6 py-24">
        <div className="relative mx-auto max-w-4xl rounded-[28px] border border-dashed border-white/15 px-6 py-16 text-center">
          {["-top-px -left-px", "-top-px -right-px", "-bottom-px -left-px", "-bottom-px -right-px"].map((p) => (
            <span key={p} className={cx("absolute h-4 w-4 border-brand/70", p)} />
          ))}
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand text-base shadow-glow-lg animate-glow-pulse">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
              <circle cx="6" cy="17" r="2.4" fill="currentColor" />
              <circle cx="18" cy="15" r="2.4" fill="currentColor" />
              <circle cx="12" cy="6" r="2.4" fill="currentColor" />
              <path d="M7.6 15.2L10.7 8M13.4 7.2l3.1 6M8 16.4l7.8-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </span>
          <RevealHeading
            text="Ready to go from disease to molecule?"
            highlight="disease to molecule?"
            className="mt-6 justify-center text-center font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl"
          />
          <p className="mx-auto mt-4 max-w-md text-ink-muted">
            Open MUMO, name a target, and watch a full docking pipeline run in one conversation. Free to start.
          </p>
          <div className="mt-8 flex justify-center">
            <CTAPair secondary="See the pipeline" secondaryHref="#pipeline" />
          </div>
        </div>
      </div>

      {/* footer columns */}
      <div className="border-t border-white/[0.06] px-6 py-16">
        <div className="mx-auto grid max-w-[1240px] gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
              A multi-agent AI partner for drug discovery. From a disease to a docked molecule —
              docking, ADMET, interactions and reports, in one conversation.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Built on RDKit · AutoDock Vina · ProLIF
            </div>
            {/* was a mailto: to hello@mumo.ai, a mailbox that doesn't exist */}
            <a
              href={GITHUB_ISSUES}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-4 inline-block text-sm text-ink-muted transition-colors hover:text-brand"
            >
              Questions or bugs → GitHub issues
            </a>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold text-ink">{c.title}</h4>
              <ul className="mt-4 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <SmartLink
                      href={l.href}
                      className="text-sm text-ink-muted transition-colors hover:text-brand"
                    >
                      {l.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-14 flex max-w-[1240px] flex-col items-center justify-between gap-6 border-t border-white/[0.06] pt-8 md:flex-row">
          <p className="text-xs text-ink-muted">© {new Date().getFullYear()} MUMO. Predictions are a research aid, not a substitute for wet-lab validation.</p>
          <div className="flex items-center gap-2.5">
            <Social label="MUMO on GitHub" href={GITHUB_REPO}>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M12 2a10 10 0 00-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.94.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 015 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0012 2z" /></svg>
            </Social>
            <Social label="MUMO on Hugging Face" href={HUGGINGFACE_SPACE}>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M12 3a9 9 0 00-9 9c0 1.6.4 3.1 1.2 4.4-.3.5-.5 1.1-.5 1.7a2.5 2.5 0 003.5 2.3A9 9 0 0012 21a9 9 0 004.3-1.1 2.5 2.5 0 003.5-2.3c0-.6-.2-1.2-.5-1.7A8.9 8.9 0 0021 12a9 9 0 00-9-9zm-3 8a1 1 0 110-2 1 1 0 010 2zm6 0a1 1 0 110-2 1 1 0 010 2zm-3 5c-1.5 0-2.8-.8-3.4-2h6.8c-.6 1.2-1.9 2-3.4 2z" /></svg>
            </Social>
          </div>
        </div>
      </div>
    </footer>
  );
}
