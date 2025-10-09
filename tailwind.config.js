// tailwind.config.ts

import type { Config } from 'tailwindcss';

const config: Config = {
  // Specify all the files that contain Tailwind utility classes
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#4f46e5',
      },
    },
  },
  plugins: [],
};

export default config;