/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'ff-orange': '#FF6B00',
        'ff-dark': '#0F0F0F',
        'ff-gray': '#1A1A1A',
      },
    },
  },
  plugins: [],
}
