/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        theme: {
          page: 'rgb(var(--theme-page) / <alpha-value>)',
          surface: 'rgb(var(--theme-surface) / <alpha-value>)',
          'surface-soft': 'rgb(var(--theme-surface-soft) / <alpha-value>)',
          card: 'rgb(var(--theme-card) / <alpha-value>)',
          'section-dark': 'rgb(var(--theme-section-dark) / <alpha-value>)',
          footer: 'rgb(var(--theme-footer) / <alpha-value>)',
          ink: 'rgb(var(--theme-ink) / <alpha-value>)',
          'ink-strong': 'rgb(var(--theme-ink-strong) / <alpha-value>)',
          muted: 'rgb(var(--theme-muted) / <alpha-value>)',
          border: 'rgb(var(--theme-border) / <alpha-value>)',
          'border-strong': 'rgb(var(--theme-border-strong) / <alpha-value>)',
          accent: 'rgb(var(--theme-accent) / <alpha-value>)',
          'accent-hover': 'rgb(var(--theme-accent-hover) / <alpha-value>)',
          'on-accent': 'rgb(var(--theme-on-accent) / <alpha-value>)',
          'accent-ink': 'rgb(var(--theme-accent-ink) / <alpha-value>)',
          'accent-soft': 'rgb(var(--theme-accent-soft) / <alpha-value>)',
          scrim: 'rgb(var(--theme-scrim) / <alpha-value>)',
        },
        primary: {
          DEFAULT: '#1C2024',
          dark: '#0C1014',
          light: '#EFECE6',
          hover: '#2D323B',
        },
        secondary: {
          DEFAULT: '#ECE7DE',
          dark: '#D3CFC2',
          light: '#F7F5F0',
        },
        heritage: {
          red: '#C93B2B',
          navy: '#1C2024',
          sky: '#D8D5CD',
          charcoal: '#353535',
          cream: '#FAF8F5',
          sand: '#EAE5DC',
          border: '#E2DED5',
        },
        // Backward-compatible mapping
        museum: {
          gold: '#1C2024',
          'gold-light': '#D8D5CD',
          'gold-dark': '#0C1014',
          obsidian: '#FAF8F5',
          surface: '#FAF8F5',
          card: '#FFFFFF',
          'card-hover': '#F5F2EB',
          input: '#FAF8F5',
          ruby: '#C93B2B',
          emerald: '#10B981',
          cyan: '#1C2024',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Plus Jakarta Sans"', '"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Plus Jakarta Sans"', '"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        museum: '0 4px 20px -2px rgba(28, 32, 36, 0.08)',
        card: '0 2px 12px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [
    function ({ addVariant }) {
      addVariant('light', ':root[data-theme="light"] &');
      addVariant('dark', ':root[data-theme="dark"] &');
    },
  ],
};
