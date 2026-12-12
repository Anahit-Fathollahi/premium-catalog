import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#18181b",
        muted: "#71717a",
        canvas: "#fafaf9",
        accent: "#d97757"
      },
      boxShadow: {
        soft: "0 12px 40px rgba(24, 24, 27, 0.06)"
      }
    }
  },
  plugins: []
};
export default config;
