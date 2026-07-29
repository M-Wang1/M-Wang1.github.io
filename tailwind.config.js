/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
    },
    extend: {
      colors: {
        git: {
          bg: "#0d1117",
          card: "#161b22",
          border: "#30363d",
          green: "#2ea44f",
          blue: "#58a6ff",
          text: "#c9d1d9",
          muted: "#8b949e",
          danger: "#f85149",
        },
        petal: {
          light: "#ffb7c5",
          medium: "#ff8da1",
          dark: "#e4717a",
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', "monospace"],
        sans: ['"Noto Sans SC"', "system-ui", "sans-serif"],
      },
      animation: {
        "petal-fall": "petalFall linear infinite",
        "typewriter": "typewriter 3s steps(40) forwards",
        "blink": "blink 0.8s step-end infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        petalFall: {
          "0%": {
            transform: "translateY(-10vh) rotate(0deg) translateX(0px)",
            opacity: "0",
          },
          "10%": { opacity: "0.8" },
          "90%": { opacity: "0.6" },
          "100%": {
            transform: "translateY(110vh) rotate(720deg) translateX(var(--drift, 100px))",
            opacity: "0",
          },
        },
        typewriter: {
          from: { width: "0" },
          to: { width: "100%" },
        },
        blink: {
          "0%, 100%": { borderColor: "transparent" },
          "50%": { borderColor: "#2ea44f" },
        },
        glow: {
          from: { boxShadow: "0 0 5px rgba(46, 164, 79, 0.3)" },
          to: { boxShadow: "0 0 20px rgba(46, 164, 79, 0.6), 0 0 40px rgba(46, 164, 79, 0.2)" },
        },
      },
    },
  },
  plugins: [],
};
