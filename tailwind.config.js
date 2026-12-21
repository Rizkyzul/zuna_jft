/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        pine: {
          50: '#EEF8F6',
          100: '#D4EFE9',
          200: '#AAE0D5',
          300: '#76C9BA',
          400: '#45AD9B',
          500: '#1F8B78',
          600: '#0F6B5B',
          700: '#0C564A',
          800: '#0B443B',
          900: '#0A3731',
          950: '#05201D',
        },
        navy: {
          800: '#182F43',
          900: '#0E2233',
          950: '#091722',
        },
        vermilion: {
          50: '#FEF3F0',
          100: '#FCE6E0',
          200: '#F8CCC0',
          300: '#F0A492',
          400: '#E57058',
          500: '#D3402A',
          600: '#BA331F',
          700: '#9B2818',
          800: '#7E2216',
          900: '#671E15',
          950: '#35100B',
        },
        amberwarm: {
          50: '#FFF7ED',
          100: '#FDEBD6',
          200: '#FAD4AE',
          600: '#C46818',
          700: '#9D4F10',
        },
        sumi: {
          DEFAULT: '#1D2434',
          soft: '#334155',
          muted: '#64748B',
        },
        paper: {
          light: '#F4F6F8',
          card: '#FFFFFF',
          dark: '#0C141C',
          darkCard: '#131E29',
          darkElev: '#1A2836',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        jp: ['"Noto Sans JP"', '"Hiragino Kaku Gothic ProN"', '"Yu Gothic"', 'sans-serif'],
        jpSerif: ['"Noto Serif JP"', '"Hiragino Mincho ProN"', '"Yu Mincho"', 'serif'],
      },
      boxShadow: {
        soft: '0 2px 10px -2px rgba(14, 34, 51, 0.05), 0 12px 28px -14px rgba(14, 34, 51, 0.08)',
        'soft-dark': '0 4px 20px -4px rgba(0, 0, 0, 0.45), 0 16px 40px -16px rgba(0, 0, 0, 0.55)',
      },
      keyframes: {
        'pulse-ring': {
          '0%': { transform: 'scale(1)', opacity: '0.65' },
          '100%': { transform: 'scale(1.5)', opacity: '0' },
        },
        'pop-in': {
          '0%': { transform: 'scale(0.96)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        'pulse-ring': 'pulse-ring 1.4s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
        'pop-in': 'pop-in 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-up': 'slide-up 0.25s ease-out',
      },
    },
  },
  plugins: [],
};
