/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#12161A",
          panel: "#191F1B",
          raised: "#20281F",
          line: "#2C362E",
        },
        gold: {
          DEFAULT: "#D4A24C",
          soft: "#E8C27E",
          dim: "#8A6A34",
        },
        ink: {
          DEFAULT: "#ECEFE9",
          muted: "#95A398",
          faint: "#5C6960",
        },
        signal: {
          ok: "#5FBF8C",
          warn: "#E0A94B",
          bad: "#D9614F",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        trace: "linear-gradient(90deg, transparent 0%, rgba(212,162,76,0.5) 50%, transparent 100%)",
      },
    },
  },
  plugins: [],
};
