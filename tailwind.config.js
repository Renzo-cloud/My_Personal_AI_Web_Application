/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}", // lahat ng React files
  ],
  theme: {
    extend: {
      colors: {
        "black": "#030740",
      }
    },
  },
  plugins: [],
}