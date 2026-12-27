/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        ink: "var(--ink)",
        stone: "var(--stone)",
        line: "var(--line)",
        terracotta: "var(--accent)",
      },
    },
  },
  plugins: [],
};
