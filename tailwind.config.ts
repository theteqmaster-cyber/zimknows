import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        zim: {
          green: "#006B3F",
          gold: "#FCD116",
          red: "#D21034",
          black: "#111827",
        },
      },
    },
  },
  plugins: [],
};
export default config;

