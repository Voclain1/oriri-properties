import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#111827",
          hover: "#0B1220",
          soft: "#1F2A3C",
        },
        gold: {
          DEFAULT: "#C8A24A",
          hover: "#B58F3A",
          soft: "#E2C988",
        },
        cream: {
          DEFAULT: "#F8F5EF",
        },
        charcoal: {
          DEFAULT: "#2F2F2F",
          muted: "#6B7280",
        },
        "soft-gray": "#F3F4F6",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "1.5rem",
          lg: "2rem",
        },
        screens: {
          "2xl": "1280px",
        },
      },
      boxShadow: {
        soft: "0 8px 30px rgba(17, 24, 39, 0.08)",
        card: "0 4px 20px rgba(17, 24, 39, 0.06)",
        "card-hover": "0 12px 40px rgba(17, 24, 39, 0.12)",
      },
      borderRadius: {
        DEFAULT: "4px",
        sm: "2px",
        md: "6px",
        lg: "10px",
      },
      letterSpacing: {
        widest: "0.25em",
      },
    },
  },
  plugins: [],
};

export default config;
