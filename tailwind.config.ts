import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: 'var(--bg-paper)',
        ink: 'var(--bg-ink)',
        accent: 'var(--accent)',
        'accent-dark': '#B81D23',
        'border-ink': 'var(--border-ink-color)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Impact', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'monospace'],
        handwritten: ['var(--font-handwritten)', 'cursive'],
      },
      boxShadow: {
        brutal: '3px 3px 0px #0A0A0B',
        'brutal-md': '4px 4px 0px #0A0A0B',
        'brutal-lg': '6px 6px 0px #0A0A0B',
        'brutal-red': '6px 6px 0px #E3242B',
        'brutal-red-sm': '3px 3px 0px #E3242B',
        'brutal-white': '4px 4px 0px #FFFFFF',
      },
      lineHeight: {
        tightest: '0.88',
      },
      animation: {
        marquee: 'marquee 25s linear infinite',
        'marquee-reverse': 'marquee-reverse 25s linear infinite',
        float: 'float 4s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(0.95)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;

