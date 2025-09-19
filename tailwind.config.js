/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'mono': ['JetBrains Mono', 'Space Mono', 'monospace'],
      },
      animation: {
        'float-slow': 'float-slow 20s ease-in-out infinite',
        'spin-very-slow': 'spin-very-slow 60s linear infinite',
        'typewriter': 'typewriter 3s steps(40) 1s forwards',
        'blink': 'blink 1s infinite',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': {
            transform: 'translateY(0px) rotate(0deg)',
          },
          '50%': {
            transform: 'translateY(-30px) rotate(180deg)',
          },
        },
        'spin-very-slow': {
          from: {
            transform: 'rotate(0deg)',
          },
          to: {
            transform: 'rotate(360deg)',
          },
        },
        typewriter: {
          from: {
            width: '0',
          },
          to: {
            width: '100%',
          },
        },
        blink: {
          '0%, 50%': {
            opacity: '1',
          },
          '51%, 100%': {
            opacity: '0',
          },
        },
      },
    },
  },
  plugins: [],
};
