/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        muse: {
          white: '#FFFFFF',
          charcoal: '#363636',
          blue: '#3735F5',
          red: '#FA354B',
          pink: '#CCFF00',
          lightblue: '#DDE8FF',
          pinkgrad: '#F4FFE3',
          neongreen: '#CCFF00',
          neongrad: '#F4FFE3',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'Outfit', 'Plus Jakarta Sans', 'sans-serif'],
        display: ['Outfit', 'Manrope', 'sans-serif'],
        jakarta: ['Plus Jakarta Sans', 'Manrope', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
};
