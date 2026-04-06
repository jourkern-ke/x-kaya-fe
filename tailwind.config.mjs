/** @type {Record<string, unknown>} */

const config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'orbitron': ['var(--font-orbitron)', 'sans-serif'],
      },
      colors: {
        'primary-gold': '#ECD06F',
        'primary-gold-2': '#F7F096',
        gray: {
          900: '#363635',
        },
        neutral: {
          500: '#8C8C8C',
        },
        red: {
          600: '#EA2224',
        },
        yellow: {
          100: '#FFEDB1',
        },
        primary: {
          100: '#ECD06F',
          200: '#F7F096',
        },
        black: {
          850: '#262626',
          900: '#171717',
          950: '#040404',
        },
      },
      animation: {
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;