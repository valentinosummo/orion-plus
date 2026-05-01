import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A0908',
          2: '#141311',
          3: '#1C1917',
          4: '#2A2622',
          5: '#3C3530',
        },
        paper: {
          DEFAULT: '#EDE6D6',
          2: 'rgba(237, 230, 214, 0.70)',
          3: 'rgba(237, 230, 214, 0.50)',
          4: 'rgba(237, 230, 214, 0.35)',
        },
        ember: {
          DEFAULT: '#E89547',
          dim: 'rgba(232, 149, 71, 0.15)',
        },
        placeholder: '#6B6558',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        ui: ['Inter Tight', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        '2xs': ['10px', { lineHeight: '1.4', letterSpacing: '0.1em' }],
      },
      letterSpacing: {
        widest: '0.2em',
        metadata: '0.15em',
      },
      backgroundImage: {
        'hero-vignette':
          'linear-gradient(0deg, rgba(10,9,8,0.95) 0%, rgba(10,9,8,0.4) 40%, transparent 65%)',
        'card-vignette':
          'linear-gradient(0deg, rgba(10,9,8,0.85) 0%, transparent 55%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(12px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
}

export default config
