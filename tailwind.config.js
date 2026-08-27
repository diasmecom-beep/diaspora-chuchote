/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Charte du logo : encre profonde + rouge signal + papier
        ink: {
          DEFAULT: "#152731",
          soft: "#41525B",
          faint: "#7C8A91",
        },
        paper: {
          DEFAULT: "#FFFFFF",
          warm: "#F5F5F3",
          rule: "#E2E3E0",
          "rule-soft": "#EDEEEB",
        },
        signal: {
          DEFAULT: "#E9331C", // rouge des ondes du logo
          ink: "#B41F0C",
        },
        // Code couleur des deux desks
        diaspora: {
          DEFAULT: "#1C51C8", // bleu — ici, le lien à distance
          ink: "#123A96",
          wash: "#EDF1FB",
        },
        afrique: {
          DEFAULT: "#C9761A", // ambre — le continent
          ink: "#9A5A11",
          wash: "#FaF2E7",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        prose: "40rem",
      },
    },
  },
  plugins: [],
};
