/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)", surface: "var(--surface)", ink: "var(--ink)",
        muted: "var(--muted)", accent: "var(--accent)", line: "var(--line)",
        "on-accent": "var(--on-accent)",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "Trebuchet MS", "system-ui", "sans-serif"],
        body: ['"Instrument Sans"', "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
    },
  },
  plugins: [],
};
