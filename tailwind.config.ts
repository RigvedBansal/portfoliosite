import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f4f1e9',
        ink: '#0d0d0d',
        ember: '#ff6537',
        smoke: '#b3b2ad',
        rule: '#30302e',
      },
      fontFamily: {
        serif: ['var(--font-news)', 'Georgia', 'serif'],
        sans: ['var(--font-geist)', 'Arial', 'sans-serif'],
        mono: ['"SFMono-Regular"', 'Consolas', '"Liberation Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config
