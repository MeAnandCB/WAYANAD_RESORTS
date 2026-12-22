import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FBFAF7",
        ink: "#121412",
        charcoal: "#2B2E2B",
        stone: "#8A8D86",
        mist: "#EEEDE7",
        forest: { DEFAULT: "#2F4A3A", light: "#4F7A5F", dark: "#1D3126", tint: "#E6EDE7" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: { wider2: "0.22em" },
    },
  },
  plugins: [],
} satisfies Config;
