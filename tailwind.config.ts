import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B1F3A",
        surface: "#F7F8FA",
        accent: "#0F9D77",
        gold: "#C9A227",
        danger: "#D64545",
        slate: "#4B5566",
      },
      fontFamily: {
        display: ["var(--font-sora)"],
        body: ["var(--font-inter)"],
        mono: ["var(--font-mono)"],
      },
    },
  },
  plugins: [],
};
export default config;