/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cinematicCharcoal: '#111111',
        editorialIvory: '#F3F0E8',
        cinematicBlue: '#356BFF',
      },
      fontFamily: {
        serif: ['var(--font-source-serif)', 'serif'],
        sans: ['var(--font-manrope)', 'sans-serif'],
        myanmar: ['var(--font-noto-myanmar)', 'sans-serif'],
      },
      transitionTimingFunction: {
        'cinematic': 'cubic-bezier(0.22, 1, 0.36, 1)',
      }
    },
  },
  plugins: [],
}