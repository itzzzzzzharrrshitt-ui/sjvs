import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#161210',
        maroon: {
          50: '#FBF3F3',
          100: '#F5E2E3',
          200: '#E9C2C5',
          300: '#D6959A',
          400: '#B95C65',
          500: '#9A2B37',
          600: '#7C1622',
          700: '#5F0F1A',
          800: '#450A13',
          900: '#2C060C',
        },
        gold: {
          50: '#FDF8EC',
          100: '#F8EDD0',
          200: '#EFDCA3',
          300: '#E2C471',
          400: '#D2A945',
          500: '#BE8F2B',
          600: '#9C721F',
          700: '#7A571A',
        },
        cream: '#FBF8F2',
        sand: '#F2EADD',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(22,18,16,.04), 0 12px 32px -12px rgba(22,18,16,.18)',
        lift: '0 2px 4px rgba(22,18,16,.05), 0 24px 48px -20px rgba(69,10,19,.28)',
      },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(14px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'fade-up': 'fade-up .6s ease-out both',
      },
    },
  },
  plugins: [],
};
export default config;
