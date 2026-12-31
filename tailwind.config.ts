import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FFFFFF",
        cream: "#FBF7EC",
        sun: { DEFAULT: "#F2CE3D", dark: "#D9B41F" },
        ink: "#141816",
        charcoal: "#2A302C",
        sand: { DEFAULT: "#F4ECDD", deep: "#E7D9BF" },
        ember: { DEFAULT: "#C4530F", light: "#F08A3C", dark: "#A3430A" },
        stone: "#8A8D86",
        mist: "#F6F3EC",
        forest: { DEFAULT: "#2F4A3A", light: "#4F7A5F", dark: "#1D3126", tint: "#E6EDE7" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        accent: ["var(--font-accent)", "Georgia", "serif"],
        ml: ["var(--font-ml)", "var(--font-sans)", "sans-serif"],
      },
      letterSpacing: { wider2: "0.22em" },
    },
  },
  plugins: [],
} satisfies Config;
