import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black: "#0a0908",
        surface: "#111010",
        surface2: "#181716",
        "off-white": "#f5f0e8",
        cream: "#ede8dc",
        gold: "#c49a3c",
        "gold-light": "#e8c46a",
        muted: "#8a8278",
        "muted-dark": "#5c574f",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-syne)", "system-ui", "sans-serif"],
        body: ["var(--font-crimson)", "Georgia", "serif"],
      },
      animation: {
        "scroll-dot": "scrolldot 1.8s ease-in-out infinite",
        "fade-up": "fadeup 0.6s ease forwards",
      },
      keyframes: {
        scrolldot: {
          "0%,100%": { opacity: "0", transform: "scaleY(0.4)", transformOrigin: "top" },
          "50%": { opacity: "1", transform: "scaleY(1)" },
        },
        fadeup: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
