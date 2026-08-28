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
        lime: {
          DEFAULT: "#CDFF04",
          400: "#d9ff33",
          500: "#CDFF04",
          600: "#b5e600",
          glow: "rgba(205, 255, 4, 0.35)",
        },
        dark: {
          bg: "#0B0B0B",
          card: "#121212",
          elevated: "#181818",
          border: "#242424",
          subtle: "#1c1c1c",
        },
        offwhite: {
          DEFAULT: "#F6F6F6",
          muted: "#A3A3A3",
          dark: "#E5E5E5",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Impact", "Oswald", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "neon": "0 0 25px -5px rgba(205, 255, 4, 0.4)",
        "neon-sm": "0 0 12px -2px rgba(205, 255, 4, 0.3)",
        "card": "0 10px 30px -10px rgba(0, 0, 0, 0.8)",
      },
      backgroundImage: {
        "radial-lime": "radial-gradient(circle at 50% 0%, rgba(205, 255, 4, 0.15), transparent 70%)",
        "mesh-dark": "radial-gradient(at 100% 0%, rgba(205, 255, 4, 0.08) 0px, transparent 50%), radial-gradient(at 0% 100%, rgba(20, 20, 20, 1) 0px, transparent 50%)",
      },
    },
  },
  plugins: [],
};
export default config;
