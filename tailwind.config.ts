import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#07070b",
        panel: "#101018",
        neon: "#8b5cf6",
        cyan: "#22d3ee",
      },
      boxShadow: {
        glow: "0 0 45px rgba(139,92,246,.35)",
      },
    },
  },
  plugins: [],
};
export default config;
