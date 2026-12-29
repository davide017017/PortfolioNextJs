/* eslint-env node */

const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,css,scss}'],

  theme: {
    extend: {
      fontFamily: {
        // Variabili CSS iniettate da next/font in src/pages/_app.tsx
        sans: ['var(--font-inter)', ...defaultTheme.fontFamily.sans],
        mono: ['var(--font-jetbrains-mono)', ...defaultTheme.fontFamily.mono],
      },
      colors: {
        'ide-bg': {
          900: '#0d1117',
          800: '#161b22',
          700: '#21262d',
          600: '#30363d',
          500: '#484f58',
        },
        mint: { 400: '#a8d8b9', 300: '#c3e8d0', 200: '#dff2e8', 100: '#f0faf4' },
        lavender: { 400: '#b8b3e9', 300: '#cec9f0', 200: '#e3e0f8', 100: '#f4f3fd' },
        peach: { 400: '#f4b8a0', 300: '#f8ccb8', 200: '#fce0d4', 100: '#fef4f0' },
        'sky-soft': { 400: '#93c5d8', 300: '#b0d8e8', 200: '#cceaf4', 100: '#e8f6fc' },
        'code-white': { DEFAULT: '#e6edf3', muted: '#8b949e', dim: '#868f99' },
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
      },
      animation: {
        blink: 'blink 1.1s step-end infinite',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
