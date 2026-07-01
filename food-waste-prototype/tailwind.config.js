/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#0058BB',
        'brand-light-blue': '#6C9FFF',
        'brand-green': '#15803D',
        'brand-light-green': '#DCFCE7',
      },
    },
  },
  plugins: [],
}
