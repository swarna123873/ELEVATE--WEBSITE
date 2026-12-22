/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      spacing: {
        4.5: '1.125rem',
      },
      opacity: {
        8: '0.08',
        16: '0.16',
        92: '0.92',
      },
    },
  },
  plugins: [],
};
