/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "Inter", "Segoe UI", "Roboto", "Helvetica", "Arial", "Apple Color Emoji", "Segoe UI Emoji"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "Liberation Mono", "Courier New", "monospace"],
      },
      colors: {
        ink: {
          950: "#070A12",
          900: "#0A1020",
          800: "#111A33",
          700: "#1A2750",
        },
        aura: {
          50: "#F5F7FF",
          100: "#E9EEFF",
          200: "#C7D2FF",
          300: "#9FB0FF",
          400: "#6F82FF",
          500: "#4B5DFF",
          600: "#3642E6",
          700: "#2B33B6",
          800: "#22288A",
          900: "#1D236B",
        },
        neon: {
          500: "#00F5D4",
          600: "#00D9BD",
        },
      },
      boxShadow: {
        glass: "0 1px 0 rgba(255,255,255,0.06) inset, 0 16px 80px rgba(0,0,0,0.55)",
        soft: "0 20px 50px rgba(0,0,0,0.35)",
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      keyframes: {
        shimmer: {
          "0%": { transform: "translateX(-60%)" },
          "100%": { transform: "translateX(60%)" },
        },
        grainMove: {
          "0%": { transform: "translate(0,0)" },
          "100%": { transform: "translate(-4%, -6%)" },
        },
      },
      animation: {
        shimmer: "shimmer 2.8s ease-in-out infinite",
        grain: "grainMove 8s steps(10) infinite",
      },
    },
  },
  plugins: [],
};
