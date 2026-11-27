/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      black: {
        DEFAULT: '#000000',
        void: '#000000',
        obsidian: '#050505',
        deep: '#090909',
        surface: '#111111',
      },
      silver: {
        DEFAULT: '#D8D8D8',
        dim: '#777777',
        muted: '#929292',
        subtle: '#B8B8B8',
        pure: '#D8D8D8',
        bright: '#E5E5E5',
        specular: '#FFFFFF',
      },
      crimson: {
        DEFAULT: '#DC143C',
        dark: '#8F001F',
        deep: '#B20D35',
        vibrant: '#DC143C',
        laser: '#F0204F',
      },
    },
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        display: ['"Cinzel"', '"Cabinet Grotesk"', 'serif'],
      },
      boxShadow: {
        'crimson-subtle': '0 0 20px -5px rgba(220, 20, 60, 0.25)',
        'crimson-glow': '0 0 35px -5px rgba(240, 32, 79, 0.35)',
        'silver-glow': '0 0 25px -5px rgba(229, 229, 229, 0.15)',
        'obsidian-deep': '0 20px 40px -15px rgba(0, 0, 0, 0.95)',
      },
      backgroundImage: {
        'obsidian-radial': 'radial-gradient(circle at 50% 30%, #111111 0%, #050505 50%, #000000 100%)',
        'crimson-flare': 'radial-gradient(circle at 50% 50%, rgba(220, 20, 60, 0.15) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
}
