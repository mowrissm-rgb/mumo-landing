/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#121212", // page background (sampled)
        surface: "#171717", // raised background
        card: "#292E2F", // panel/card background
        nav: "#192417", // nav bar tint
        brand: {
          DEFAULT: "#4ADE80", // primary mint accent
          bright: "#73E178", // solid UI green (buttons/icons)
          glow: "#A1EEB6", // neon glow text
          deep: "#177976", // teal, data/balance surfaces
        },
        accent: {
          orange: "#ED9618", // crypto accent
          copper: "#C87941",
          silver: "#C9D1D3",
          gold: "#E8B44A",
        },
        ink: {
          DEFAULT: "#EEFAF6", // primary text
          muted: "#B2B9A9", // secondary text
          faint: "#6B7F64",
        },
        up: "#4ADE80",
        down: "#F87171",
      },
      fontFamily: {
        sans: ["General Sans", "Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "General Sans", "Inter", "sans-serif"],
      },
      borderRadius: { card: "16px", pill: "999px" },
      boxShadow: {
        glow: "0 0 24px rgba(74,222,128,0.35)",
        "glow-lg": "0 0 60px rgba(74,222,128,0.25)",
        "glow-inset":
          "inset 0 0 0 1px rgba(74,222,128,0.4), 0 0 40px rgba(74,222,128,0.2)",
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "marquee-left": {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-50%,0,0)" },
        },
        "marquee-right": {
          "0%": { transform: "translate3d(-50%,0,0)" },
          "100%": { transform: "translate3d(0,0,0)" },
        },
        "marquee-up": {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(0,-50%,0)" },
        },
        "blur-in": {
          "0%": { opacity: "0", filter: "blur(12px)", transform: "translateY(24px)" },
          "100%": { opacity: "1", filter: "blur(0)", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(-6px)" },
          "50%": { transform: "translateY(6px)" },
        },
        "glow-pulse": {
          "0%,100%": { opacity: "0.55", filter: "drop-shadow(0 0 6px rgba(74,222,128,0.5))" },
          "50%": { opacity: "1", filter: "drop-shadow(0 0 22px rgba(74,222,128,0.85))" },
        },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        shimmer: {
          "0%": { transform: "translateX(-120%) skewX(-12deg)" },
          "100%": { transform: "translateX(220%) skewX(-12deg)" },
        },
        drift: {
          "0%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(12px,-16px,0)" },
          "100%": { transform: "translate3d(0,0,0)" },
        },
        comet: {
          "0%": { transform: "translate3d(-10vw,0,0) rotate(35deg)", opacity: "0" },
          "10%": { opacity: "1" },
          "100%": { transform: "translate3d(60vw,40vh,0) rotate(35deg)", opacity: "0" },
        },
        "draw-line": { to: { strokeDashoffset: "0" } },
        rain: { to: { transform: "translateY(100%)" } },
        "bounce-arrow": {
          "0%,100%": { transform: "translateY(0)", opacity: "0.5" },
          "50%": { transform: "translateY(8px)", opacity: "1" },
        },
      },
      animation: {
        "marquee-left": "marquee-left 32s linear infinite",
        "marquee-right": "marquee-right 32s linear infinite",
        "marquee-up": "marquee-up 24s linear infinite",
        ticker: "marquee-left 30s linear infinite",
        "ticker-reverse": "marquee-right 30s linear infinite",
        "blur-in": "blur-in 0.7s cubic-bezier(0.16,1,0.3,1) both",
        float: "float 4s ease-in-out infinite",
        "glow-pulse": "glow-pulse 3.5s ease-in-out infinite",
        "spin-slow": "spin-slow 20s linear infinite",
        "spin-slower": "spin-slow 60s linear infinite",
        shimmer: "shimmer 2.2s ease-in-out infinite",
        drift: "drift 12s ease-in-out infinite",
        comet: "comet 3s linear infinite",
        rain: "rain 8s linear infinite",
        "bounce-arrow": "bounce-arrow 1.5s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
