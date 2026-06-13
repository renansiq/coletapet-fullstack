import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          amber: '#F59E0B',
          'amber-deep': '#D97706',
          teal: '#0D9488',
          'teal-light': '#99F6E4',
          cream: '#FFFBEB',
          brown: '#92400E',
        },
      },
      fontFamily: {
        heading: ['Nunito', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
