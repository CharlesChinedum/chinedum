/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,md,ts}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#16120e", soft: "#574f46", line: "#3a332b" },
        ochre: { DEFAULT: "#dda863", light: "#f4c688" },
        cobalt: { DEFAULT: "#1a4fe0", dark: "#123bb0" },
        sand: "#bdb2a4",
        line: "#dcd8d2",
      },
      fontFamily: {
        sans: ["Archivo Variable", "Arial", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.2, 0.8, 0.2, 1)",
      },
    },
  },
  plugins: [],
};
