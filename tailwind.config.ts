import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    /* Replace entire palette with design tokens — no default color bleed */
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      black: '#000000',
      lime: { DEFAULT: '#D2FF35', dark: '#B8E62A' },
      purple: { DEFAULT: '#5C2EBF', dark: '#3C1A8C' },
      magenta: '#E94BCB',
      pink: '#F0BFD4',
      mustard: '#E8A93B',
      brown: '#3D2A1F',
      ink: { DEFAULT: '#0E0E13', '2': '#1A1A1F' },
      cream: '#F4EFE6',
      paper: '#FBF7EE',
      pass: { DEFAULT: '#16A34A', bg: '#DCFCE7' },
      fail: { DEFAULT: '#DC2626', bg: '#FEE2E2' },
      gold: { DEFAULT: '#F59E0B', bg: '#FEF3C7' },
      nmr: { DEFAULT: '#0891B2', bg: '#CFFAFE' },
      line: 'rgba(14,14,19,0.10)',
      gray: {
        100: '#ECECEF',
        300: '#C8C8CE',
        500: '#5A5A63',
        700: '#2A2A30',
      },
    },
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Manrope', '"Inter Tight"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Tight"', '"DM Sans"', '-apple-system', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: {
        pill: '999px',
        '4xl': '32px',
        '5xl': '40px',
      },
      boxShadow: {
        card: '0 1px 0 rgba(14,14,19,.04), 0 12px 32px -16px rgba(14,14,19,.16)',
        nav: '0 2px 24px -8px rgba(14,14,19,.12)',
        phone: '0 60px 100px -40px rgba(0,0,0,.5)',
      },
      letterSpacing: {
        tighter2: '-0.045em',
        tighter3: '-0.035em',
        eyebrow: '0.14em',
      },
    },
  },
  plugins: [],
}

export default config
