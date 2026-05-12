import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,js,jsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Crafting Table brand
        ink: {
          950: "#05060a",
          900: "#0a0b12",
          850: "#0f1018",
          800: "#13141d",
          700: "#1a1c27",
          600: "#23252f",
        },
        neon: {
          violet: "#8b5cf6",
          fuchsia: "#d946ef",
          cyan: "#22d3ee",
          mint: "#34d399",
          amber: "#f59e0b",
          rose: "#fb7185",
        },
        glass: {
          line: "rgba(255,255,255,0.08)",
          surface: "rgba(255,255,255,0.04)",
          hover: "rgba(255,255,255,0.07)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "monospace"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent 0%, rgba(5,6,10,0.8) 70%, rgba(5,6,10,1) 100%)",
        "neon-conic":
          "conic-gradient(from 180deg at 50% 50%, #8b5cf6 0deg, #22d3ee 120deg, #d946ef 240deg, #8b5cf6 360deg)",
        "aurora":
          "radial-gradient(60% 60% at 50% 0%, rgba(139,92,246,0.35) 0%, rgba(34,211,238,0.12) 35%, rgba(217,70,239,0.08) 60%, transparent 100%)",
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(139,92,246,0.55), 0 0 80px -20px rgba(34,211,238,0.35)",
        "glow-sm": "0 0 20px -5px rgba(139,92,246,0.55)",
        "inner-line": "inset 0 0 0 1px rgba(255,255,255,0.06)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        spinSlow: {
          to: { transform: "rotate(360deg)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.4s linear infinite",
        "spin-slow": "spinSlow 18s linear infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
