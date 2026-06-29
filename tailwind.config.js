/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B0F14',
          soft: '#11161D',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          alt: '#F3F5F7',
          dark: '#161B22',
          darkAlt: '#1C222B',
        },
        electric: {
          50: '#EEF4FF',
          100: '#D9E6FF',
          200: '#B3CDFF',
          300: '#82AAFF',
          400: '#4C82FF',
          500: '#155EEF',
          600: '#0F4AC2',
          700: '#0C3A99',
          800: '#0A2E78',
          900: '#08245F',
        },
        charge: {
          DEFAULT: '#5EC8FF',
          soft: '#A6E3FF',
        },
        muted: {
          DEFAULT: '#6B7280',
          dark: '#9AA4B2',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        wideish: '0.08em',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(21, 94, 239, 0.45)',
        card: '0 2px 24px -4px rgba(11, 15, 20, 0.08)',
        cardDark: '0 2px 24px -4px rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'grid-fade': 'linear-gradient(to bottom, transparent, currentColor)',
      },
      keyframes: {
        pulseLine: {
          '0%, 100%': { opacity: '0.3', transform: 'scaleX(0.92)' },
          '50%': { opacity: '1', transform: 'scaleX(1)' },
        },
        floatUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        pulseLine: 'pulseLine 2.4s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
      },
      maxWidth: {
        screen2xl: '1440px',
      },
    },
  },
  plugins: [],
};
