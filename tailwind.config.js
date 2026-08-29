/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
        cinzel: ['Cinzel', 'serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
      },
      colors: {
        void: {
          gold: '#f59e0b',
          'gold-light': '#fbbf24',
          amber: '#1d1d20ff',
          dark: '#0a0a0c',
          card: '#121216',
        }
      }
    },
  },
  plugins: [],
}
