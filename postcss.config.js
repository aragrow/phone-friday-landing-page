// postcss.config.js

/** @type {import('postcss-load-config').Config} */
module.exports = {
  plugins: {
    // This is the essential plugin for Tailwind CSS v4
    '@tailwindcss/postcss': {},
    // You can uncomment autoprefixer if you need it for older browser support
    // 'autoprefixer': {}, 
  },
};