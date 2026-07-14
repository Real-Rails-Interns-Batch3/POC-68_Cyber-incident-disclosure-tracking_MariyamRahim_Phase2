// frontend/tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          // Financial Rail: Cold obsidian with slate-purple undertone
          bg: '#0A0B0F', // Deep obsidian base
          surface: '#12141C', // Slate-purple surface
          border: '#1E2130', // Dark slate-purple border
          cyan: '#7C8CBA', // Muted slate-purple accent (replacing cyan)
          indigo: '#6B5B8E',
          red: '#D45A6A',
          yellow: '#C4A35A',
          green: '#6B9E7A',
          orange: '#C47A5A',
          tx: '#E8E6ED',
          tx2: '#8A87A8',
          tx3: '#4A4868',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'slide-in': 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-out': 'slideOut 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        slideIn: {
          from: {
            transform: 'translateX(100%)',
            opacity: '0',
          },
          to: {
            transform: 'translateX(0)',
            opacity: '1',
          },
        },
        slideOut: {
          from: {
            transform: 'translateX(0)',
            opacity: '1',
          },
          to: {
            transform: 'translateX(100%)',
            opacity: '0',
          },
        },
      },
    },
  },
  plugins: [],
}