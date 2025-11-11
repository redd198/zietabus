/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1B3A5F',        // Bleu marine (Z du logo)
        'primary-dark': '#0F2744', // Bleu marine plus foncé
        accent: '#00BCD4',         // Cyan (+ du logo)
        'accent-light': '#4DD0E1', // Cyan plus clair
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
