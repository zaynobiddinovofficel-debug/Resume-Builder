/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#0f172a',
        mist: '#f5f7fb',
        slate: {
          950: '#0b1224',
        },
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(15, 23, 42, 0.15)',
      },
    },
  },
  plugins: [],
};
