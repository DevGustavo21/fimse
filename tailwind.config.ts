import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#FFFFFF",
        surface: "#F6F6FB",
        lav: "#E9E9FB",
        ink: "#15152B",
        muted: "#6B6B7D",
        line: "#EAEAF1",
        indigo: "#3B34C9",
        "indigo-soft": "#5A53E0",
        navy: "#1B1B40",
        gold: "#B8960C",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        label: "0.18em",
      },
      maxWidth: {
        editorial: "1200px",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(21, 21, 43, 0.04), 0 12px 32px rgba(21, 21, 43, 0.06)",
        "card-hover":
          "0 2px 6px rgba(21, 21, 43, 0.06), 0 20px 48px rgba(21, 21, 43, 0.10)",
        soft: "0 10px 40px rgba(21, 21, 43, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
