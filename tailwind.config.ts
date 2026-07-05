import type { Config } from 'tailwindcss'
import animate from 'tailwindcss-animate'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#F9FAFB',
        foreground: '#1F2937',
        emerald: '#064E3B',
        gold: '#D4AF37',
        amber: '#F59E0B',
        charcoal: '#1F2937',
        'surface-dim': '#F3F4F6',
      },
      fontFamily: {
        display: ['Bodoni Moda', 'serif'],
        body: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [animate],
} satisfies Config
