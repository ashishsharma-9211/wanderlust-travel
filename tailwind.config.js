/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ocean: {
          DEFAULT: '#06283D',
          50: '#D7E3EB',
          100: '#B0C8D7',
          200: '#7BA3BA',
          300: '#467E9C',
          400: '#1A5878',
          500: '#06283D',
          600: '#052234',
          700: '#041C2A',
          800: '#031620',
          900: '#021017',
        },
        teal: {
          DEFAULT: '#136F63',
          light: '#1B9080',
          dark: '#0E5249',
          50: '#E2F1EF',
          100: '#BDE3DD',
        },
        sand: {
          DEFAULT: '#E8D8C3',
          light: '#F0E5D5',
          dark: '#D4C0A5',
        },
        sunset: {
          DEFAULT: '#F28C5B',
          light: '#F5A878',
          dark: '#E07544',
        },
        cream: '#F7F5F2',
        charcoal: '#111111',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'ultra-wide': '0.25em',
        'mega': '0.35em',
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        scrollIndicator: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '40%': { opacity: '1' },
          '100%': { transform: 'translateY(100%)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        scrollIndicator: 'scrollIndicator 2.5s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
};
