/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Define your mom's brand colors here. These are placeholders —
      // swap them for her actual brand palette. Using CSS custom properties
      // (via Tailwind's extend) means you change colors in ONE place.
      colors: {
        brand: {
          50:  '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',  // primary accent
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
        neutral: {
          warmWhite: '#faf8f5',
          cream:     '#f5f0e8',
        },
      },
      fontFamily: {
        // Display font for headings — pick something with personality.
        // You'll load these via next/font in layout.tsx (see below).
        display: ['var(--font-display)', 'serif'],
        body:    ['var(--font-body)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
