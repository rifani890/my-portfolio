import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FFFFF0",
        ink: "#0a0a0a",
        accent: {
          yellow: "#FFE500",
          red: "#FF2D20",
          blue: "#0057FF",
        },
      },
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "sans-serif"],
      },
      boxShadow: {
        brutal: "4px 4px 0px #000",
        "brutal-white": "4px 4px 0px #fff",
        "brutal-lg": "8px 8px 0px #000",
        "brutal-lg-white": "8px 8px 0px #fff",
        "brutal-yellow": "4px 4px 0px #FFE500",
        "brutal-red": "4px 4px 0px #FF2D20",
        "brutal-blue": "4px 4px 0px #0057FF",
      },
      borderWidth: {
        "3": "3px",
      },
      animation: {
        "spin-slow": "spin 3s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
