import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bar: {
          green: "#24382a",
          "green-dark": "#1a2a1f",
          "green-darker": "#121e16",
          "green-light": "#2e4a36",
          gold: "#c8a94e",
          "gold-light": "#dac06a",
          "gold-muted": "#a8903e",
          cream: "#f0e8d0",
          "cream-light": "#f7f2e6",
          warm: "#faf8f2",
        },
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "sans-serif"],
        serif: ['"Playfair Display"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
