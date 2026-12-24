/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#3a484e',
        'bg-deep': '#33403f',
        fg: '#e8edee',
        // Lightened from the reference (#a7b2b4 / #7e8c8f) to pass WCAG AA on bg and cards.
        'fg-muted': '#c4cdcf',
        'fg-faint': '#b4bec0',
        accent: '#94a3a7',
        'accent-dark': '#6c777b',
        'accent-cyan': '#c3cdce',
        line: 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk Variable"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px #ffffff0f, 0 20px 60px -20px #78828580',
      },
      keyframes: {
        'gradient-pan': {
          '0%, 100%': { backgroundPosition: '0%' },
          '50%': { backgroundPosition: '100%' },
        },
        'aurora-shift': {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(4%,-3%) scale(1.08)' },
          '66%': { transform: 'translate(-3%,4%) scale(0.96)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-ring': {
          '0%': { opacity: '0.7', transform: 'scale(0.9)' },
          '100%': { opacity: '0', transform: 'scale(2.2)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'gradient-pan': 'gradient-pan 6s infinite',
        'aurora-shift': 'aurora-shift 18s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(.2,.6,.4,1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
