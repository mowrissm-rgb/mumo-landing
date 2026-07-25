import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  fadeUp,
  gridStagger,
  gridItem,
  headingContainer,
  headingWord,
  tiltIn,
  useCountUp,
} from "../../lib/motion";
import { ROUTES, SECTIONS, isExternal, isInternalRoute } from "../../lib/links";

/* ── tiny classnames helper ── */
export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* map of motion-wrapped intrinsic tags (safer than dynamic motion(stringTag)) */
const MOTION = {
  div: motion.div,
  p: motion.p,
  span: motion.span,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  section: motion.section,
  ul: motion.ul,
} as const;
type MotionTagName = keyof typeof MOTION;

/* ── icons ── */
export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M7 17L17 7M17 7H8M17 7V16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function Plus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/* ── eyebrow pill (small tag above headings) ── */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-pill border border-white/10 bg-white/[0.03]",
        "px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-ink-muted",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brand shadow-glow animate-glow-pulse" />
      {children}
    </span>
  );
}

/* ── circular arrow badge; rotates 45° on parent hover ── */
export function ArrowCircle({ className = "" }: { className?: string }) {
  return (
    <span
      className={cx(
        "grid h-8 w-8 place-items-center rounded-full bg-base/90 text-base",
        "transition-transform duration-300 ease-expo group-hover:rotate-45",
        className,
      )}
    >
      <ArrowUpRight className="h-4 w-4 text-brand" />
    </span>
  );
}

/* ── buttons: solid pill + outline pill ──
   `href` is deliberately required. A button with nowhere to go is a bug, and
   making it a type error means one can't ship by accident. */
type BtnProps = {
  children: ReactNode;
  href: string;
  onClick?: () => void;
  className?: string;
  arrow?: boolean;
};

/**
 * One link element that picks the right behaviour for its destination:
 * in-app routes go through react-router (no full page reload, so the smooth
 * scroll and Supabase session survive), external ones open in a new tab, and
 * "#…" anchors fall through to the Lenis handler in useLenis.
 */
export function SmartLink({
  href,
  onClick,
  className,
  children,
}: {
  href: string;
  onClick?: () => void;
  className: string;
  children: ReactNode;
}) {
  if (isInternalRoute(href)) {
    return (
      <Link to={href} onClick={onClick} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      onClick={onClick}
      className={className}
      {...(isExternal(href) ? { target: "_blank", rel: "noreferrer noopener" } : {})}
    >
      {children}
    </a>
  );
}

export function SolidButton({ children, href, onClick, className = "", arrow = true }: BtnProps) {
  return (
    <SmartLink
      href={href}
      onClick={onClick}
      className={cx(
        "group inline-flex items-center gap-3 rounded-pill bg-ink py-1.5 pl-6 pr-1.5",
        "text-sm font-semibold text-base transition-all duration-300 ease-expo",
        "hover:shadow-glow-lg focus-visible:outline focus-visible:outline-2",
        "focus-visible:outline-offset-2 focus-visible:outline-brand",
        className,
      )}
    >
      <span>{children}</span>
      {arrow && <ArrowCircle />}
    </SmartLink>
  );
}

export function GhostButton({ children, href, onClick, className = "", arrow = false }: BtnProps) {
  return (
    <SmartLink
      href={href}
      onClick={onClick}
      className={cx(
        "group inline-flex items-center gap-2 rounded-pill border border-white/15 px-6 py-3",
        "text-sm font-medium text-ink transition-all duration-300 ease-expo",
        "hover:border-brand/60 hover:text-brand-glow hover:bg-brand/5",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
        "focus-visible:outline-brand",
        className,
      )}
    >
      <span>{children}</span>
      {arrow && <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />}
    </SmartLink>
  );
}

export function CTAPair({
  primary = "Launch MUMO",
  secondary = "Watch it work",
  // Launch always goes through /login: the Streamlit app's auth gate bounces
  // unauthenticated visitors straight back here, so linking it at the app URL
  // just costs the user a round trip.
  primaryHref = ROUTES.login,
  secondaryHref = SECTIONS.pipeline,
  className = "",
}: {
  primary?: string;
  secondary?: string;
  primaryHref?: string;
  secondaryHref?: string;
  className?: string;
}) {
  return (
    <div className={cx("flex flex-wrap items-center gap-3", className)}>
      <SolidButton href={primaryHref}>{primary}</SolidButton>
      <GhostButton href={secondaryHref} arrow>
        {secondary}
      </GhostButton>
    </div>
  );
}

/* ── generic reveal (fade + rise) ── */
export function Reveal({
  children,
  as = "div",
  className = "",
  delay = 0,
  variants = fadeUp,
}: {
  children: ReactNode;
  as?: MotionTagName;
  className?: string;
  delay?: number;
  variants?: Variants;
}) {
  const reduce = useReducedMotion();
  const MotionTag = MOTION[as];
  return (
    <MotionTag
      className={className}
      variants={variants}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}

/* ── staggered grid wrapper + item ── */
export function StaggerGrid({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={gridStagger}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </motion.div>
  );
}
export function StaggerItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={gridItem}>
      {children}
    </motion.div>
  );
}

/* ── signature heading: word-by-word blur-in, optional glow phrase ── */
export function RevealHeading({
  text,
  highlight,
  className = "",
  as = "h2",
}: {
  text: string;
  highlight?: string;
  className?: string;
  as?: MotionTagName;
}) {
  const reduce = useReducedMotion();
  const MotionTag = MOTION[as];
  const words = text.split(" ");
  const hlWords = highlight ? highlight.split(" ") : [];
  const hlSet = new Set(hlWords.map((w) => w.toLowerCase().replace(/[^a-z0-9]/gi, "")));

  return (
    <MotionTag
      className={cx("flex flex-wrap", className)}
      variants={headingContainer}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      {words.map((w, i) => {
        const bare = w.toLowerCase().replace(/[^a-z0-9]/gi, "");
        const glow = hlSet.has(bare);
        return (
          <motion.span
            key={i}
            variants={headingWord}
            className={cx("mr-[0.28em] inline-block", glow && "text-glow")}
          >
            {w}
          </motion.span>
        );
      })}
    </MotionTag>
  );
}

/* ── infinite marquee, IO-gated + pause-on-hover + edge fade ── */
export function Marquee({
  children,
  direction = "left",
  className = "",
  itemClassName = "",
  pauseOnHover = true,
  fade = true,
}: {
  children: ReactNode;
  direction?: "left" | "right";
  className?: string;
  itemClassName?: string;
  pauseOnHover?: boolean;
  fade?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "200px" });
  const reduce = useReducedMotion();
  const anim = direction === "left" ? "animate-marquee-left" : "animate-marquee-right";
  return (
    <div
      ref={ref}
      className={cx("relative w-full overflow-hidden", fade && "mask-fade-x", pauseOnHover && "pause-on-hover", className)}
    >
      <div
        className={cx("flex w-max shrink-0", !reduce && anim)}
        style={{ animationPlayState: inView && !reduce ? "running" : "paused" }}
      >
        <div className={cx("flex shrink-0", itemClassName)}>{children}</div>
        <div className={cx("flex shrink-0", itemClassName)} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}

/* ── 3D tilt entrance card ── */
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className="persp">
      <motion.div
        className={className}
        variants={tiltIn}
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ── count-up number ── */
export function CountUp({
  value,
  format = (n) => n.toLocaleString(),
  prefix = "",
  suffix = "",
  className = "",
}: {
  value: number;
  format?: (n: number) => string;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const val = useCountUp(value, inView);
  return (
    <span ref={ref} className={cx("tabular-nums", className)}>
      {prefix}
      {format(val)}
      {suffix}
    </span>
  );
}

/* ── section shell with optional grid / bloom backgrounds ── */
export function Section({
  children,
  id,
  className = "",
  containerClassName = "",
  grid = false,
  bloom = false,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  containerClassName?: string;
  grid?: boolean;
  bloom?: boolean;
}) {
  return (
    <section
      id={id}
      className={cx(
        "relative overflow-hidden px-6 py-24 md:py-32",
        grid && "grid-bg",
        bloom && "bloom",
        className,
      )}
    >
      <div className={cx("relative z-10 mx-auto w-full max-w-[1240px]", containerClassName)}>
        {children}
      </div>
    </section>
  );
}
