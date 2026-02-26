import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        wood: "var(--wood)",
        fire: "var(--fire)",
        earth: "var(--earth)",
        metal: "var(--metal)",
        water: "var(--water)",
        background: "var(--bg-deep)",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
        logo: ["var(--font-playfair)", "serif"],
      },
      fontWeight: {
        extralight: "200",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
