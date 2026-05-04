/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#fafaf7',
        surface: '#ffffff',
        ink: {
          DEFAULT: '#0e1a14',
          soft: '#5a6862',
        },
        line: '#e4e6e0',
        sage: {
          DEFAULT: '#2d5a3d',
          soft: '#d8e4dc',
          light: '#8fc8a4',
        },
        mint: '#ecf3ee',
      },
      fontFamily: {
        serif: ["'Fraunces'", 'Georgia', 'serif'],
        sans: ["'Be Vietnam Pro'", 'system-ui', 'sans-serif'],
      },
      fontSize: {
        eyebrow: ['13px', { lineHeight: '1.2', letterSpacing: '0.1em', fontWeight: '500' }],
        caption: ['13px', { lineHeight: '1.4' }],
        body: ['16px', { lineHeight: '1.55' }],
        lead: ['19px', { lineHeight: '1.5' }],
        h3: ['19px', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '500' }],
        'h3-lg': ['32px', { lineHeight: '1.1' }],
        stat: ['48px', { lineHeight: '1', letterSpacing: '-0.02em' }],
        h2: ['clamp(36px, 4.5vw, 56px)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        h1: ['clamp(48px, 7vw, 92px)', { lineHeight: '1.02', letterSpacing: '-0.025em' }],
      },
      borderRadius: {
        pill: '100px',
        card: '20px',
        'card-lg': '24px',
        slab: '32px',
      },
      boxShadow: {
        soft: '0 4px 30px rgba(14, 26, 20, 0.04)',
        'card-hover': '0 12px 40px rgba(14, 26, 20, 0.06)',
      },
      maxWidth: {
        container: '1280px',
      },
      spacing: {
        section: '120px',
        'hero-y': '100px',
      },
      backgroundImage: {
        'sage-radial': 'radial-gradient(ellipse at 20% 0%, rgba(45, 90, 61, 0.35), transparent 50%)',
      },
      animation: {
        'pulse-soft': 'pulseSoft 2s linear infinite',
      },
      keyframes: {
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
      },
    },
  },
  plugins: [],
};
