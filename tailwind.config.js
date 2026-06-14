/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pomodoro: {
          DEFAULT: "#db524d",
          hover: "#c94742",
          light: "#ffebea",
        },
        shortBreak: {
          DEFAULT: "#468e95",
          hover: "#3d7d83",
          light: "#eef8f8",
        },
        longBreak: {
          DEFAULT: "#437ea8",
          hover: "#396e94",
          light: "#eef5fa",
        },
      },
      fontFamily: {
        sans: ["Kanit", "Noto Sans Display", "sans-serif"],
      },
      boxShadow: {
        'modern': '0 4px 20px -2px rgba(0, 0, 0, 0.05), 0 2px 8px -1px rgba(0, 0, 0, 0.03)',
        'premium': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      }
    },
  },
  plugins: [],
}
