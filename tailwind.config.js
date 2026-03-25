/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'spotify-black': '#191414',
        'spotify-green': '#1DB954',
        'spotify-gray': '#121212',
        'spotify-highlight': '#282828',
        'spotify-text': '#B3B3B3',
      },
    },
  },
  plugins: [],
}
