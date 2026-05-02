/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        brand: {
          50:  "#eaf3de",
          100: "#c0dd97",
          200: "#97c459",
          300: "#639922",
          400: "#3b6d11",
          500: "#27500a",
          600: "#173404",
        },
        slate: {
          850: "#0f172a",
          950: "#020617",
        },
      },
      animation: {
        "fade-up":   "fadeUp 0.4s ease both",
        "fade-in":   "fadeIn 0.3s ease both",
        "bar-grow":  "barGrow 0.8s cubic-bezier(0.4,0,0.2,1) both",
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
      },
      keyframes: {
        fadeUp:   { "0%": { opacity: 0, transform: "translateY(12px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
        fadeIn:   { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        barGrow:  { "0%": { width: "0%" }, "100%": { width: "var(--target-w)" } },
        pulseDot: { "0%,100%": { opacity: 1 }, "50%": { opacity: 0.3 } },
      },
    },
  },
  plugins: [],
};
