/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forsythia: "#FFC801",
        nocturnal: "#114C5A",
        arctic: "#F1F6F4",
        saffron: "#FF9932",
        mint: "#D9E8E2",
        oceanic: "#172B36",
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "monospace"],
        sans: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
