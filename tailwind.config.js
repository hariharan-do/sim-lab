/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fredoka', 'Nunito', 'system-ui', 'sans-serif'],
        sans: ['Nunito', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        peach: {
          50: '#FFF6F2',
          100: '#FFE8DF',
          200: '#FFD0BE',
          300: '#FFB399',
          400: '#FF8E6B',
        },
        lavender: {
          50: '#F7F5FF',
          100: '#EDE8FF',
          200: '#DAD0FF',
          300: '#BFAEFF',
          400: '#9D84FF',
        },
        skytoy: {
          50: '#F2F9FF',
          100: '#E0F1FF',
          200: '#BAE0FF',
          300: '#8AC9FF',
          400: '#55AFFF',
        },
        mint: {
          50: '#F1FBF7',
          100: '#DCF7EC',
          200: '#B5EED7',
          300: '#82DFBC',
        },
      },
      boxShadow: {
        toy: '0 6px 0 0 rgba(71, 61, 92, 0.12), 0 12px 24px -6px rgba(71, 61, 92, 0.1)',
        'toy-hover': '0 10px 0 0 rgba(71, 61, 92, 0.14), 0 18px 30px -6px rgba(71, 61, 92, 0.14)',
        'toy-sm': '0 4px 0 0 rgba(71, 61, 92, 0.12)',
        'toy-btn': '0 4px 0 0 rgba(71, 61, 92, 0.18)',
      },
    },
  },
  plugins: [],
};
