import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      opacity: Object.fromEntries(
        Array.from({ length: 101 }, (_, i) => [String(i), String(i / 100)]),
      ),
      colors: {
        /* Legacy utility names are kept so the theme can be swapped without
           changing components or their behavior. `navy` is the teal ladder;
           `gold` and `orange` are the Marafid warm accents. */
        navy: {
          50: '#EDF8F4',
          100: '#D8F0E9',
          200: '#BBE4D9',
          300: '#8FD1C0',
          400: '#62AF9C',
          500: '#438574',
          600: '#276D5D',
          700: '#14574A',
          800: '#10453D',
          900: '#09352D',
          950: '#082C25',
        },
        orange: {
          50: '#FFF5F0',
          100: '#FCE9E0',
          200: '#F7D3C2',
          300: '#EEB49D',
          400: '#E49573',
          500: '#D1693A',
          600: '#AA4E30',
          700: '#98351F',
          800: '#762818',
          900: '#591E15',
        },
        gold: {
          50: '#FCF5F7',
          100: '#F5DCE4',
          200: '#F1C7D1',
          300: '#EEB49D',
          400: '#E5A0B4',
          500: '#D1693A',
          600: '#AA4E30',
          700: '#98351F',
          800: '#7C233B',
          900: '#631429',
        },
        marafid: {
          teal: '#017C64',
          green: '#1F997D',
          mint: '#8FD1C0',
          rust: '#D1693A',
          brick: '#98351F',
          peach: '#EEB49D',
          rose: '#E5A0B4',
          magenta: '#B23D5B',
          maroon: '#631429',
        },
        surface: {
          DEFAULT: '#F5FBF8',
          2: '#E9F5EF',
          3: '#DBEFE7',
          alt: '#E9F5EF',
          subtle: 'rgba(255, 255, 255, 0.06)',
        },
        'green-brand': {
          DEFAULT: '#017C64',
          dark: '#115C4F',
          light: '#1F997D',
        },
        accent: {
          gold: '#D1693A',
          goldLight: '#EEB49D',
          goldGradient: 'linear-gradient(135deg, #EEB49D, #D1693A, #B23D5B)',
        },
        border: {
          subtle: 'rgba(255, 255, 255, 0.1)',
          medium: 'rgba(255, 255, 255, 0.2)',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-arabic)', 'system-ui', 'sans-serif'],
        inter: ['var(--font-latin)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-2xl': ['clamp(2.9rem, 7.4vw, 6.25rem)', { lineHeight: '1.02', letterSpacing: '-0.02em' }],
        'display-xl': ['clamp(2.25rem, 5.1vw, 4.15rem)', { lineHeight: '1.12', letterSpacing: '-0.015em' }],
        'display-lg': ['clamp(1.85rem, 3.6vw, 3.1rem)', { lineHeight: '1.16', letterSpacing: '-0.012em' }],
        'display-md': ['clamp(1.4rem, 2.2vw, 1.9rem)', { lineHeight: '1.28', letterSpacing: '-0.008em' }],
        'display-sm': ['clamp(1.1rem, 1.5vw, 1.35rem)', { lineHeight: '1.38', letterSpacing: '-0.004em' }],

        'stat-lg': ['clamp(2.25rem, 3.4vw, 3rem)', { lineHeight: '1', letterSpacing: '-0.02em' }],
        'stat-xl': ['clamp(3.75rem, 12vw, 8rem)', { lineHeight: '0.9', letterSpacing: '-0.03em' }],

        countdown: ['clamp(1.55rem, 2.8vw, 2.15rem)', { lineHeight: '1.05', letterSpacing: '-0.01em' }],

        'body-lg': ['1.0625rem', { lineHeight: '1.8', letterSpacing: '-0.005em' }],
        'body-md': ['1rem', { lineHeight: '1.75', letterSpacing: '-0.004em' }],
        'body-sm': ['0.9375rem', { lineHeight: '1.72', letterSpacing: '-0.002em' }],
        'body-xs': ['0.875rem', { lineHeight: '1.65' }],

        'label-sm': ['clamp(0.8125rem, 1.7vw, 0.875rem)', { lineHeight: '1.45', letterSpacing: '0.01em' }],
        'label-xs': ['clamp(0.75rem, 1.5vw, 0.8125rem)', { lineHeight: '1.4', letterSpacing: '0.02em' }],
        'label-2xs': ['clamp(0.75rem, 1.25vw, 0.8125rem)', { lineHeight: '1.4', letterSpacing: '0.03em' }],
        'label-nav': ['0.78rem', { lineHeight: '1.4', letterSpacing: '0' }],
      },
      spacing: {
        section: 'var(--gap-section)',
      },
      maxWidth: {
        shell: 'var(--shell)',
        prose: '64ch',
        narrow: '46ch',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(209, 105, 58,0.32), 0 24px 70px -20px rgba(209, 105, 58,0.35)',
        card: '0 1px 2px rgba(8, 44, 37,0.05), 0 20px 45px -26px rgba(8, 44, 37,0.35)',
        'card-lg': '0 2px 4px rgba(8, 44, 37,0.06), 0 50px 90px -46px rgba(8, 44, 37,0.45)',
        header: '0 1px 0 rgba(209, 105, 58,0.16), 0 16px 45px -22px rgba(8, 44, 37,0.45)',
        gold: '0 18px 50px -24px rgba(31, 153, 125,0.55)',
      },
      backgroundImage: {
        'grid-light':
          'linear-gradient(to right, rgba(1, 124, 100,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(1, 124, 100,0.06) 1px, transparent 1px)',
        'grid-dark':
          'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '58px 58px',
      },
      keyframes: {
        'dash-flow': {
          '0%': { strokeDashoffset: '260' },
          '100%': { strokeDashoffset: '0' },
        },
        'pulse-node': {
          '0%, 100%': { opacity: '0.28', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.5)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        sheen: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
        'marquee-x': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-rtl': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(50%)' },
        },
        'arch-glow': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.9' },
        },
      },
      animation: {
        'dash-flow': 'dash-flow 3.2s linear infinite',
        'pulse-node': 'pulse-node 3s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
        sheen: 'sheen 2.4s ease-in-out infinite',
        'marquee-x': 'marquee-x 42s linear infinite',
        'arch-glow': 'arch-glow 7s ease-in-out infinite',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
