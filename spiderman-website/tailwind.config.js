/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        spiderman: {
          red: '#E62429',
          blue: '#2B4C7E',
          dark: '#1a1a1a',
        }
      },
      fontFamily: {
        'hero': ['Impact', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
