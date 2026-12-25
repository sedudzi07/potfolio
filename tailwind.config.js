/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './js/**/*.js'],
  theme: {
    // The palette is deliberately closed: ice 60%, ocean 30%, aqua 10%.
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      ice: 'rgb(234 246 255 / <alpha-value>)', // #EAF6FF
      ocean: 'rgb(22 78 120 / <alpha-value>)', // #164E78
      aqua: 'rgb(66 214 181 / <alpha-value>)', // #42D6B5
    },
    fontFamily: {
      display: ['"Libre Caslon Display"', 'Georgia', 'serif'],
      sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
    },
    extend: {
      fontSize: {
        hero: ['clamp(3.25rem, 8vw, 7rem)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
        title: ['clamp(2.5rem, 5vw, 4.25rem)', { lineHeight: '1.05', letterSpacing: '-0.015em' }],
        skill: ['clamp(2.75rem, 6vw, 5.25rem)', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
      },
      maxWidth: { page: '80rem' },
    },
  },
  plugins: [],
};
