/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        ink: '#0A0A0F',
        surface: '#111118',
        card: '#16161F',
        border: '#1E1E2E',
        accent: '#6C63FF',
        'accent-hot': '#FF4D8D',
        'accent-glow': '#6C63FF33',
        muted: '#6B6B80',
        soft: '#AEAECC',
        light: '#F0F0FF',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backgroundImage: {
        'mesh': 'radial-gradient(at 20% 20%, #6C63FF22 0%, transparent 60%), radial-gradient(at 80% 80%, #FF4D8D15 0%, transparent 60%)',
        'card-shine': 'linear-gradient(135deg, rgba(108,99,255,0.08) 0%, transparent 60%)',
      },
      boxShadow: {
        'glow': '0 0 40px rgba(108,99,255,0.25)',
        'glow-hot': '0 0 30px rgba(255,77,141,0.2)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
      }
    },
  },
  plugins: [],
}
