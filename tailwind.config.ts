import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./content/**/*.{md,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"]
      },
      colors: {
        brand: {
          DEFAULT: "#4C6EF5",
          foreground: "#F7F9FF",
          muted: "#D6E0FF",
          accent: "#FFE066"
        }
      },
      boxShadow: {
        glow: "0 15px 45px -15px rgba(76, 110, 245, 0.5)"
      },
      backgroundImage: {
        "grid-radial":
          "radial-gradient(circle at center, rgba(76,110,245,0.25) 0, rgba(76,110,245,0.15) 30%, transparent 60%)",
        "gradient-glass":
          "linear-gradient(135deg, rgba(31,41,55,0.8) 0%, rgba(76,110,245,0.35) 100%)"
      }
    }
  },
  plugins: []
};

export default config;
