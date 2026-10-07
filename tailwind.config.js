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
          DEFAULT: '#034A7F',
          dark: '#023359',
          light: '#EBF3F8',
          hover: '#023c68',
        },
        secondary: {
          DEFAULT: '#ECE7DE',
          dark: '#D3CFC2',
          light: '#F7F5F0',
        },
        heritage: {
          red: '#C93B2B',
          navy: '#034A7F',
          sky: '#AED2E8',
          charcoal: '#353535',
          cream: '#FAF8F5',
          sand: '#EAE5DC',
          border: '#E2DED5',
        },
        // Backward-compatible mapping
        museum: {
          gold: '#034A7F',
          'gold-light': '#AED2E8',
          'gold-dark': '#023359',
          obsidian: '#FAF8F5',
          surface: '#FAF8F5',
          card: '#FFFFFF',
          'card-hover': '#F5F2EB',
          input: '#FAF8F5',
          ruby: '#C93B2B',
          emerald: '#10B981',
          cyan: '#034A7F',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Cinzel"', '"Playfair Display"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        museum: '0 4px 20px -2px rgba(3, 74, 127, 0.08)',
        card: '0 2px 12px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
};
