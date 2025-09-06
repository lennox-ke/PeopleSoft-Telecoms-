/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#0066FF',
        'primary-blue-light': '#4D94FF',
        'primary-blue-dark': '#0047B3',
        'secondary-grey': '#F0F4F8',
        'dark-grey': '#455A64',
        'accent-blue': '#00E5FF',
        'success': '#00C853',
        'warning': '#FFD600',
        'error': '#FF3D00',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'soft': '0 10px 25px -5px rgba(0, 0, 0, 0.05)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.05)',
        'hover': '0 15px 45px rgba(0, 0, 0, 0.1)',
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'hero-pattern': 'radial-gradient(circle at 25% 35%, rgba(0, 102, 255, 0.1) 0%, transparent 25%), radial-gradient(circle at 75% 65%, rgba(0, 229, 255, 0.1) 0%, transparent 25%)',
        'gradient-blue': 'linear-gradient(90deg, #0066FF, #00E5FF)',
      },
    },
  },
  plugins: [],
};