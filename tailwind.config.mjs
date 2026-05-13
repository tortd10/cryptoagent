/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts}'],
  theme: {
    extend: {
      colors: {
        // Base surfaces
        void:    '#080a0c',
        pit:     '#0d1014',
        shaft:   '#13181e',
        crust:   '#1a2029',
        plate:   '#222c38',
        rim:     '#2e3d4f',

        // Accents
        acid:    '#00ff88',       // primary green
        'acid-dim': '#00cc6a',
        ember:   '#ffaa00',       // amber accent
        'ember-dim': '#cc8800',
        flux:    '#00d4ff',       // cyan data highlight
        fault:   '#ff4455',       // error/loss red

        // Text
        ink:     '#e8edf2',
        mist:    '#8fa3b8',
        ghost:   '#4a5f74',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        '2xs': '0.625rem',
      },
      borderRadius: {
        sm: '2px',
        DEFAULT: '4px',
        md: '6px',
        lg: '10px',
      },
      boxShadow: {
        'glow-acid':  '0 0 20px rgba(0,255,136,0.15), 0 0 60px rgba(0,255,136,0.05)',
        'glow-ember': '0 0 20px rgba(255,170,0,0.15), 0 0 60px rgba(255,170,0,0.05)',
        'glow-flux':  '0 0 20px rgba(0,212,255,0.15)',
        'panel':      '0 1px 0 rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.02)',
      },
      backgroundImage: {
        'grid-void': `
          linear-gradient(rgba(46,61,79,0.15) 1px, transparent 1px),
          linear-gradient(90deg, rgba(46,61,79,0.15) 1px, transparent 1px)
        `,
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
      },
      backgroundSize: {
        'grid': '32px 32px',
      },
      animation: {
        'pulse-slow':  'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'scan':        'scan 8s linear infinite',
        'flicker':     'flicker 0.15s infinite',
        'fade-in':     'fadeIn 0.4s ease forwards',
        'slide-up':    'slideUp 0.5s cubic-bezier(0.16,1,0.3,1) forwards',
        'ticker':      'ticker 30s linear infinite',
      },
      keyframes: {
        scan: {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.85' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
