/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#050711', 900: '#090F22', 800: '#101835' },
        electric: '#2563EB',
        neon: { blue: '#00B7FF', violet: '#A855F7' },
        royal: { purple: '#7C3AED', gold: '#F5B942' }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Rajdhani', 'sans-serif'],
      },
      boxShadow: {
        'neon-blue': '0 0 25px rgba(0, 183, 255, 0.35)',
        'neon-violet': '0 0 25px rgba(168, 85, 247, 0.35)',
        'neon-gold': '0 0 25px rgba(245, 185, 66, 0.35)',
      }
    },
  },
  plugins: [],
};