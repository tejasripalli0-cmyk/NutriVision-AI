/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF9F0", ivory: "#F8F1E5", terracotta: { DEFAULT: "#C96B45", dark: "#A9532F" },
        olive: { DEFAULT: "#66754A", dark: "#4F5C39" }, sage: "#8A9A6B", cocoa: { DEFAULT: "#795548", dark: "#4E342E" },
        mustard: "#D9A441", peach: "#F2D4B8", line: "#E6D9C3",
      },
      fontFamily: {
        display: ['"Literata"', "Georgia", "Cambria", "serif"],
        sans: ['"Hanken Grotesk"', "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
      },
      keyframes: {
        drift: { "0%,100%": { transform: "translateY(0) rotate(var(--r,0deg))" }, "50%": { transform: "translateY(-9px) rotate(calc(var(--r,0deg) + 2deg))" } },
        sweep: { "0%": { transform: "translateX(-100%)" }, "100%": { transform: "translateX(350%)" } },
      },
      animation: { drift: "drift 14s ease-in-out infinite", sweep: "sweep 1.6s ease-in-out infinite" },
    },
  },
  plugins: [],
};
