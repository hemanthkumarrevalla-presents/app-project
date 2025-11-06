import forms from '@tailwindcss/forms'

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E6F0FF',
          100: '#CCE0FF',
          200: '#99C2FF',
          300: '#66A3FF',
          400: '#3385FF',
          500: '#0B63F6',
          600: '#084CC4',
          700: '#063693',
          800: '#042062',
          900: '#020A31',
        },
        slate: {
          950: '#0F172A',
        },
        success: '#1DB68B',
        warning: '#F6A609',
        danger: '#EF5DA8',
      },
      fontFamily: {
        sans: ['\"Inter\"', 'ui-sans-serif', 'system-ui'],
        display: ['\"Plus Jakarta Sans\"', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        card: '0 20px 45px -24px rgba(15, 23, 42, 0.35)',
      },
      backgroundImage: {
        'radial-accent': 'radial-gradient(circle at top left, rgba(11, 99, 246, 0.15), transparent 60%)',
        'radial-accent-strong': 'radial-gradient(circle at top right, rgba(11, 99, 246, 0.25), transparent 55%)',
      },
    },
  },
  plugins: [forms],
}

