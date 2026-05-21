import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ow: {
          orange: '#f99e1a',
          blue: '#00a5e2',
          dark: '#10151f',
          card: '#182131'
        }
      }
    }
  },
  plugins: []
};

export default config;
