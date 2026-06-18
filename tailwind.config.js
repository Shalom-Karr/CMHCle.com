/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./site/**/*.html'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0c1a2e',
          50: '#f3f5f8',
          100: '#e1e6ee',
          200: '#bdc7d6',
          300: '#8a9ab1',
          400: '#56698a',
          500: '#374a6b',
          600: '#243553',
          700: '#162542',
          800: '#0c1a2e',
          900: '#070f1d',
        },
        gold: {
          DEFAULT: '#b8893f',
          50: '#fbf6ec',
          100: '#f3e6c8',
          200: '#e7cd93',
          300: '#d6ae5e',
          400: '#c79a4a',
          500: '#b8893f',
          600: '#956c2f',
          700: '#705025',
          800: '#4d371a',
          900: '#2c1f0f',
        },
        cream: {
          DEFAULT: '#faf6ee',
          50: '#fdfbf6',
          100: '#faf6ee',
          200: '#f2ead6',
          300: '#e7d9b5',
        },
        ink: '#15191f',
      },
      fontFamily: {
        sans: ['"Work Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        hebrew: ['"Frank Ruhl Libre"', '"David Libre"', 'Georgia', 'serif'],
        serif: ['"Frank Ruhl Libre"', 'Georgia', 'serif'],
      },
      maxWidth: {
        container: '76rem',
      },
    },
  },
  plugins: [],
};
