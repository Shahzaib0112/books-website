/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f3f8',
          100: '#dae2f0',
          200: '#b5c5e0',
          300: '#8498c9',
          400: '#5a72a8',
          500: '#3d5489',
          600: '#2e406f',
          700: '#243359',
          800: '#1c2845',
          900: '#161e36',
          950: '#0e1426',
        },
        burgundy: {
          50: '#fcf4f4',
          100: '#fae8e8',
          200: '#f5d3d3',
          300: '#ecadad',
          400: '#df7d7d',
          500: '#cd5454',
          600: '#b83838',
          700: '#9a2c2c',
          800: '#7f2727',
          900: '#6b2424',
          950: '#3c1212',
        },
        gold: {
          50: '#fdfbf3',
          100: '#faf3dc',
          200: '#f4e7b6',
          300: '#ecd585',
          400: '#e3bd54',
          500: '#d4a434',
          600: '#bc8428',
          700: '#9a6321',
          800: '#7f4e20',
          900: '#6c411f',
          950: '#3f2210',
        },
        cream: {
          50: '#fefdfb',
          100: '#fdfaf3',
          200: '#faf3e3',
          300: '#f5e8cc',
          400: '#eed7a8',
          500: '#e4c17e',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in': {
          '0%': { opacity: '0', transform: 'translateX(-24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-soft': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(37, 211, 102, 0.4)' },
          '50%': { boxShadow: '0 0 0 12px rgba(37, 211, 102, 0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out forwards',
        'fade-in': 'fade-in 0.6s ease-out forwards',
        'slide-in': 'slide-in 0.5s ease-out forwards',
        float: 'float 3s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
