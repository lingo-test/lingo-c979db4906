/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        airbnb: {
          red: '#FF5A5F',
          dark: '#222222',
          light: '#F7F7F7',
        }
      }
    },
  },
  plugins: [],
}