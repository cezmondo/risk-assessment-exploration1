/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          DEFAULT: '#0d1f3c',
          light: '#1a3460',
          dark: '#080f1e',
        },
        teal: {
          DEFAULT: '#00b09b',
          light: '#00c9b1',
          dark: '#008f7c',
          50: '#e6faf8',
          100: '#b3f0ea',
          500: '#00b09b',
          600: '#008f7c',
        },
        gold: {
          DEFAULT: '#f5a623',
          light: '#ffc04d',
          dark: '#d4880c',
        },
        slate: {
          card: '#f7f9fc',
          border: '#e2e8f0',
        },
        archetype: {
          protector: '#5b7fa6',
          optimizer: '#7c5cbf',
          seeker: '#00b09b',
          maximizer: '#f5a623',
        },
      },
      backgroundImage: {
        'protector-gradient': 'linear-gradient(135deg, #1a3460 0%, #5b7fa6 100%)',
        'optimizer-gradient': 'linear-gradient(135deg, #2d1b6b 0%, #7c5cbf 100%)',
        'seeker-gradient': 'linear-gradient(135deg, #0d3d38 0%, #00b09b 100%)',
        'maximizer-gradient': 'linear-gradient(135deg, #5c3a00 0%, #f5a623 100%)',
        'navy-gradient': 'linear-gradient(135deg, #0d1f3c 0%, #1a3460 100%)',
      },
      boxShadow: {
        card: '0 2px 16px rgba(13, 31, 60, 0.08)',
        'card-hover': '0 4px 24px rgba(13, 31, 60, 0.14)',
        glow: '0 0 32px rgba(0, 176, 155, 0.4)',
        'glow-gold': '0 0 32px rgba(245, 166, 35, 0.4)',
        sheet: '0 -8px 40px rgba(13, 31, 60, 0.16)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'scale-in': 'scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'fade-up': 'fadeUp 0.3s ease-out',
        'slide-up': 'slideUp 0.35s cubic-bezier(0.32, 0.72, 0, 1)',
      },
      keyframes: {
        scaleIn: {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        fadeUp: {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
