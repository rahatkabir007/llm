/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#f77b1c',
          blue: '#1f64ff',
          green: '#4bbf73',
          midnight: '#0f172a',
        },
        neutral: {
          25: '#fbfcfe',
          50: '#f7f8fb',
          100: '#eef2f6',
          200: '#e1e7ef',
          300: '#cdd5df',
          400: '#9aa4b5',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
        },
        accent: {
          card: '#ffffff',
          soft: '#f4f7ff',
        },
        success: '#7ec870',
        warning: '#f29d38',
        ink: '#0b1b2a',
        muted: '#5f6f83',
        divider: '#e5e7eb',
        chat: {
          inbound: '#f7f8fb',
          outbound: '#1f64ff',
        },
      },
      fontFamily: {
        sans: ['Quicksand', 'Sora', 'sans-serif'],
        display: ['Sora', 'Quicksand', 'sans-serif'],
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
