/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
      colors: {
        ink: '#101316',
        paper: '#fffaf5',
        orange: '#ff4d1c',
        'orange-dark': '#e83b0e',
      },
      boxShadow: {
        soft: '0 14px 45px rgba(22, 18, 15, .08)',
      },
    },
  },
  plugins: [],
}
