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
        // Military green scale — use as bg-mil-500, text-mil-100, border-mil-700 etc.
        mil: {
          50:  "#f2f5ee",
          100: "#dde5d4",
          200: "#b8c9a6",
          300: "#8faa78",
          400: "#6b8c52",
          500: "#4a6b30",
          600: "#3a5424",
          700: "#2c4019",
          800: "#1e2e10",
          900: "#131d0a",
          950: "#0b1106",
        },
      },
      fontFamily: {
        mono: ["'Courier New'", "Courier", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
