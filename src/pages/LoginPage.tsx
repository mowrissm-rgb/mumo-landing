import { useRef, useState } from "react";
import { gsap } from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { supabase } from "../lib/supabase";
import { Logo } from "../components/fx/Nav";
import { FLOWER_VIDEO, MUMO_APP_URL, SESSION_QUERY_PARAM } from "../config";

type Mode = null | "login" | "signup";

/* Shared control styling, on the landing page's mint/charcoal tokens. The old
   classes here (bg-text-primary, border-stroke, --w1) were removed in the
   redesign, which left the buttons with no fill and the inputs with no focus
   ring at all. */
const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

const PRIMARY_BTN =
  "flex-1 rounded-full text-sm px-6 py-3 bg-brand text-base font-semibold " +
  "transition-all hover:shadow-glow hover:brightness-105 disabled:opacity-50 " +
  FOCUS_RING;

const SECONDARY_BTN =
  "flex-1 rounded-full text-sm px-6 py-3 border border-white/15 text-ink font-medium " +
  "transition-all hover:border-brand/60 hover:text-brand-glow hover:bg-brand/5 " +
  FOCUS_RING;

const FIELD =
  "rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3 text-sm text-ink " +
  "placeholder:text-ink-muted outline-none transition-colors focus:border-brand " +
  "focus:ring-1 focus:ring-brand/40";

const QUIET_BTN =
  "text-xs text-ink-muted hover:text-brand transition-colors text-center rounded " + FOCUS_RING;

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [unconfirmedEmail, setUnconfirmedEmail] = useState<string | null>(null);
  const flower = useRef<HTMLDivElement>(null);

  const chooseMode = (m: Mode) => {
    setError(null);
    setInfo(null);
    setMode(m);
    if (flower.current) {
      gsap.fromTo(
        flower.current,
        { rotate: 0, scale: 1.06 },
        { rotate: 360, scale: 1, duration: 1.4, ease: "power3.out" }
      );
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setInfo(null);
    setUnconfirmedEmail(null);
    const { data, error: err } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);
    if (err) {
      if (/confirm/i.test(err.message)) {
        setError(
          "Your email isn't confirmed yet — check your inbox (and spam folder) for the confirmation link."
        );
        setUnconfirmedEmail(email.trim());
      } else {
        setError(err.message);
      }
      return;
    }
    const refreshToken = data.session?.refresh_token;
    if (refreshToken) {
      // Hand off to the Streamlit app already signed in — auth_store.py's
      // restore_session() reads this same query param and resumes the
      // session, so there's no second login on the other side.
      window.location.href = `${MUMO_APP_URL}?${SESSION_QUERY_PARAM}=${encodeURIComponent(
        refreshToken
      )}`;
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setInfo(null);
    const { error: err } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    });
    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    setInfo("Account created — check your email to confirm, then log in.");
    setMode("login");
  };

  const handleResend = async () => {
    if (!unconfirmedEmail) return;
    setError(null);
    const { error: err } = await supabase.auth.resend({
      type: "signup",
      email: unconfirmedEmail,
    });
    if (err) setError(err.message);
    else setInfo("Confirmation email resent — give it a minute to arrive.");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-base text-ink flex flex-col items-center px-6 pt-10 pb-16">
      {/* same flower clip, full-bleed, blurred + dimmed — an ambient backdrop
          behind the featured circular video rather than an empty dark page */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0 scale-110 blur-2xl opacity-50"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={FLOWER_VIDEO} type="video/mp4" />
      </video>
      <div className="absolute inset-0 z-[1] bg-base/75" />
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(700px 500px at 50% 30%, rgba(74,222,128,0.14), transparent 65%)",
        }}
      />

      <div className="relative z-10 self-start md:self-center mb-8">
        <Logo />
      </div>

      <div
        ref={flower}
        className="relative z-10 w-[240px] h-[240px] md:w-[280px] md:h-[280px] rounded-full overflow-hidden"
        style={{
          boxShadow:
            "0 0 70px -12px rgba(74,222,128,0.38), inset 0 0 0 1px rgba(255,255,255,0.08)",
        }}
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        >
          <source src={FLOWER_VIDEO} type="video/mp4" />
        </video>
      </div>

      <p className="relative z-10 font-display text-xl md:text-2xl text-ink text-center mt-8 max-w-md">
        "Every cure begins with a single question."
      </p>
      <p className="relative z-10 text-sm text-ink-muted mb-8">Sign in to begin your discovery.</p>

      <div className="relative z-10 w-full max-w-sm">
        <AnimatePresence mode="wait">
          {mode === null && (
            <motion.div
              key="chooser"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="flex gap-4"
            >
              <button
                onClick={() => chooseMode("login")}
                className={PRIMARY_BTN}
              >
                Log in
              </button>
              <button
                onClick={() => chooseMode("signup")}
                className={SECONDARY_BTN}
              >
                Sign up
              </button>
            </motion.div>
          )}

          {mode === "login" && (
            <motion.form
              key="login"
              onSubmit={handleLogin}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 flex flex-col gap-4"
            >
              <input
                type="email"
                required
                autoComplete="email"
                aria-label="Email address"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={FIELD}
              />
              <input
                type="password"
                required
                autoComplete="current-password"
                aria-label="Password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={FIELD}
              />
              <button type="submit" disabled={loading} className={PRIMARY_BTN}>
                {loading ? "Logging in…" : "Log in"}
              </button>
              {unconfirmedEmail && (
                <button type="button" onClick={handleResend} className={SECONDARY_BTN}>
                  Resend confirmation email
                </button>
              )}
              <button
                type="button"
                onClick={() => chooseMode("signup")}
                className={QUIET_BTN}
              >
                New here? Create an account
              </button>
            </motion.form>
          )}

          {mode === "signup" && (
            <motion.form
              key="signup"
              onSubmit={handleSignup}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 flex flex-col gap-4"
            >
              <input
                type="email"
                required
                autoComplete="email"
                aria-label="Email address"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={FIELD}
              />
              <input
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                aria-label="Password, at least 6 characters"
                placeholder="Password (at least 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={FIELD}
              />
              <button type="submit" disabled={loading} className={PRIMARY_BTN}>
                {loading ? "Creating account…" : "Create account"}
              </button>
              <button
                type="button"
                onClick={() => chooseMode("login")}
                className={QUIET_BTN}
              >
                Already have an account? Log in
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        {error && (
          <p className="mt-4 text-sm text-center text-red-300 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
            {error}
          </p>
        )}
        {info && (
          <p className="mt-4 text-sm text-center text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3">
            {info}
          </p>
        )}
      </div>
    </div>
  );
}
