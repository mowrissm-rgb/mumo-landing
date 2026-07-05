import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { supabase } from "../lib/supabase";
import { FLOWER_VIDEO, MUMO_APP_URL, SESSION_QUERY_PARAM } from "../config";

type Mode = null | "login" | "signup";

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
    <div className="relative min-h-screen overflow-hidden bg-bg text-text-primary flex flex-col items-center px-6 pt-10 pb-16">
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
      <div className="absolute inset-0 z-[1] bg-bg/70" />
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(700px 500px at 50% 30%, rgba(47,127,196,0.14), transparent 65%)",
        }}
      />

      <Link
        to="/"
        className="relative z-10 self-start md:self-center font-display italic text-xl accent-text mb-8"
      >
        mumo
      </Link>

      <div
        ref={flower}
        className="relative z-10 w-[240px] h-[240px] md:w-[280px] md:h-[280px] rounded-full overflow-hidden"
        style={{
          boxShadow:
            "0 0 70px -12px rgba(111,184,236,0.45), inset 0 0 0 1px rgba(255,255,255,0.08)",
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

      <p className="relative z-10 font-display italic text-xl md:text-2xl text-text-primary text-center mt-8 max-w-md">
        "Every cure begins with a single question."
      </p>
      <p className="relative z-10 text-sm text-muted mb-8">Sign in to begin your discovery.</p>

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
                className="flex-1 rounded-full text-sm px-6 py-3 bg-text-primary text-bg font-medium hover:scale-105 transition-transform"
              >
                Log in
              </button>
              <button
                onClick={() => chooseMode("signup")}
                className="flex-1 rounded-full text-sm px-6 py-3 border-2 border-stroke text-text-primary font-medium hover:scale-105 hover:border-transparent transition-all"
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
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3 text-sm text-text-primary placeholder:text-muted outline-none focus:border-[var(--w1)] transition-colors"
              />
              <input
                type="password"
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3 text-sm text-text-primary placeholder:text-muted outline-none focus:border-[var(--w1)] transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="rounded-full text-sm px-6 py-3 bg-text-primary text-bg font-medium hover:scale-[1.02] transition-transform disabled:opacity-50"
              >
                {loading ? "Logging in…" : "Log in"}
              </button>
              {unconfirmedEmail && (
                <button
                  type="button"
                  onClick={handleResend}
                  className="rounded-full text-sm px-6 py-2.5 border border-stroke text-text-primary hover:border-transparent hover:scale-[1.02] transition-all"
                >
                  Resend confirmation email
                </button>
              )}
              <button
                type="button"
                onClick={() => chooseMode("signup")}
                className="text-xs text-muted hover:text-text-primary transition-colors text-center"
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
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3 text-sm text-text-primary placeholder:text-muted outline-none focus:border-[var(--w1)] transition-colors"
              />
              <input
                type="password"
                required
                minLength={6}
                placeholder="Password (at least 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3 text-sm text-text-primary placeholder:text-muted outline-none focus:border-[var(--w1)] transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="rounded-full text-sm px-6 py-3 bg-text-primary text-bg font-medium hover:scale-[1.02] transition-transform disabled:opacity-50"
              >
                {loading ? "Creating account…" : "Create account"}
              </button>
              <button
                type="button"
                onClick={() => chooseMode("login")}
                className="text-xs text-muted hover:text-text-primary transition-colors text-center"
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
