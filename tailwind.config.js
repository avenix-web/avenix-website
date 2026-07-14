/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: {
            50: '#eef4ff',
            100: '#dbe6fe',
            200: '#bfd4fe',
            300: '#93b6fd',
            400: '#5f8ffa',
            500: '#3b6bf5',
            600: '#2563EB',
            700: '#1d4fc4',
            800: '#1e429c',
            900: '#1e3a7c',
          },
          violet: {
            400: '#a78bfa',
            500: '#8b5cf6',
            600: '#7c3aed',
            700: '#6d28d9',
          },
          ink: {
            950: '#05070d',
            900: '#0a0e1a',
            800: '#0f1524',
            700: '#161d2e',
            600: '#232b3f',
          },
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Clash Display"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #2563EB 0%, #7c3aed 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(124,58,237,0.15) 100%)',
        'radial-fade': 'radial-gradient(circle at 50% 0%, rgba(37,99,235,0.18), transparent 60%)',
      },
      boxShadow: {
        glow: '0 0 60px -15px rgba(37,99,235,0.45)',
        'glow-violet': '0 0 60px -15px rgba(124,58,237,0.45)',
        soft: '0 20px 60px -20px rgba(2,6,23,0.35)',
        'soft-lg': '0 30px 90px -30px rgba(2,6,23,0.45)',
      },
      borderRadius: {
        xl2: '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'spin-slow': 'spin 14s linear infinite',
        gradient: 'gradient 8s ease infinite',
        marquee: 'marquee 30s linear infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.55 },
        },
      },
    },
  },
  plugins: [],
};
