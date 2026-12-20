/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        space: "#04050d",
        void: "#070917",
        panel: "#0b0e22",
        line: "rgba(130,150,255,0.16)",
        ink: "#e8ecff",
        muted: "#a3abd0",
        cyan: { DEFAULT: "#5ce1ff", soft: "#a6efff" },
        violet: { DEFAULT: "#9d7bff", deep: "#6d4aff" },
        pink: "#ff6ad5",
        ok: "#5cf2a6",
        // legacy names still used by a few utilities
        primary: "#04050d",
        secondary: "#a3abd0",
        tertiary: "#0b0e22",
      },
      fontFamily: {
        sans: ['"Space Grotesk Variable"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
        display: ['"Unbounded Variable"', '"Space Grotesk Variable"', "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(92,225,255,.25), 0 10px 40px -10px rgba(92,225,255,.35)",
        "glow-violet": "0 0 0 1px rgba(157,123,255,.3), 0 20px 60px -20px rgba(157,123,255,.55)",
      },
      screens: { xs: "450px" },
      keyframes: {
        pulseDot: { "0%,100%": { opacity: 1 }, "50%": { opacity: 0.35 } },
        drift: { "0%": { transform: "translateY(0)" }, "100%": { transform: "translateY(-50%)" } },
        spinSlow: { to: { transform: "rotate(360deg)" } },
        scan: { "0%": { transform: "translateY(-100%)" }, "100%": { transform: "translateY(100%)" } },
        orbit: { from: { transform: "rotate(0deg)" }, to: { transform: "rotate(360deg)" } },
        counter: { from: { transform: "rotate(0deg)" }, to: { transform: "rotate(-360deg)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        shimmer: { "0%": { backgroundPosition: "-200% 0" }, "100%": { backgroundPosition: "200% 0" } },
      },
      animation: {
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
        "spin-slow": "spinSlow 40s linear infinite",
        "spin-slower": "spinSlow 70s linear infinite reverse",
        scan: "scan 6s linear infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};
