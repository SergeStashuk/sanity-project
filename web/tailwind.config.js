/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      // hex instead of var() so bg-primary/50 works
      colors: {
        primary: '#07083D',
        secondary: '#0A108C',
        accent: '#0A8DF5',
        text: '#121D33',
        surface: '#EDEDF4',
      },
      fontFamily: {
        display: ['Baskervville', 'Georgia', 'serif'],
        body: ['Montserrat', 'sans-serif'],
      },
      fontSize: {
        xs: '0.75rem',
        sm: 'var(--font-size-sm)',     /* 14px */
        base: 'var(--font-size-base)', /* 16px */
        md: 'var(--font-size-md)',     /* 20px */
        lg: 'var(--font-size-lg)',     /* 25px */
        xl: 'var(--font-size-xl)',     /* 30px */
        '2xl': 'var(--font-size-2xl)', /* 40px */
        '3xl': 'var(--font-size-3xl)', /* 45px */
        '4xl': 'var(--font-size-4xl)', /* 56px */
        '5xl': 'var(--font-size-5xl)', /* 68px */
      },
      letterSpacing: {
        h1: 'var(--tracking-h1)',
        h4: 'var(--tracking-h4)',
        accent: 'var(--tracking-accent)',
        body: 'var(--tracking-body)',
        button: 'var(--tracking-button)',
      },
      lineHeight: {
        flat: 'var(--line-height-flat)',
        tight: 'var(--line-height-tight)',
        h3: 'var(--line-height-h3)',
        normal: 'var(--line-height-normal)',
        relaxed: 'var(--line-height-relaxed)',
      },
      spacing: {
        xs: 'var(--space-xs)',   /* 4px */
        sm: 'var(--space-sm)',   /* 8px */
        md: 'var(--space-md)',   /* 16px */
        lg: 'var(--space-lg)',   /* 24px */
        xl: 'var(--space-xl)',   /* 32px */
        '2xl': 'var(--space-2xl)', /* 48px */
        '3xl': 'var(--space-3xl)', /* 64px */
      },
    },
    container: {
      center: true,
      padding: '1.5rem',
    },
  },
  plugins: [],
}
