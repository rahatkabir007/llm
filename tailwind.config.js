/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          1: '#16223E',  // Dark blue (replaces navy-600/800/900)
          2: '#2596be',  // Primary teal (replaces accent-500/600/700, teal-600)
          3: '#7ec870',  // Green (replaces green-600)
        },
        ink: '#0b1b2a',
        muted: '#5f6f83',
        card: '#fff',
      },
      fontFamily: {
        'quicksand': ['Quicksand', 'sans-serif'],
      },
      maxWidth: {
        container: '1200px',
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1.25rem',  // px-5 (20px)
          md: '1.5rem',        // px-6 (24px)
        },
      },
    },
  },
  plugins: [],
};
