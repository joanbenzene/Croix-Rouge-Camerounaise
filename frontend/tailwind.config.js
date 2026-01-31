/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'red-cross': '#D32F2F', // Rouge standard Croix-Rouge
      },
    },
  },
  plugins: [],
}
