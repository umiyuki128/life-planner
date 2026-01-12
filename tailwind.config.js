/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#020617',
        },
        crimson: {
          500: '#dc143c',
          600: '#b01030',
          700: '#8b0d26',
        }
      },
    },
  },
  plugins: [],
}
