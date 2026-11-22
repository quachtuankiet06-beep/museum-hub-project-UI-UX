/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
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
  plugins: [],
};
