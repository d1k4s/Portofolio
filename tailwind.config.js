/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      fontFamily: {
        space: ['"Space Grotesk"', 'sans-serif'],
      },
      colors: {
        paper: {
          light: '#fbfbfb',
          dark: '#11151c',
        },
        ink: {
          light: '#111827',
          dark: '#f3f4f6',
        },
        brand: {
          accent: '#eab308',
        }
      }
    },
  },
  plugins: [],
}
