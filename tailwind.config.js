/**
 * Theme tokens. Colors and fonts come from CSS variables that the active template sets
 * (see src/templates/theme.js), so they can be changed from the admin panel.
 */
const v = (name) => `rgb(var(${name}) / <alpha-value>)`;

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        navy: {
          700: v("--navy-700"),
          800: v("--navy-800"),
          900: v("--navy-900"),
          950: v("--navy-950"),
        },
        brand: {
          200: v("--brand-200"),
          300: v("--brand-300"),
          400: v("--brand-400"),
          500: v("--brand-500"),
          600: v("--brand-600"),
        },
        brand2: {
          500: v("--brand2-500"),
          600: v("--brand2-600"),
        },
        // Generic template colors.
        skin: {
          bg: v("--c-bg-rgb"),
          surface: v("--c-surface-rgb"),
          text: v("--c-text-rgb"),
          primary: v("--c-primary-rgb"),
          accent: v("--c-accent-rgb"),
        },
      },
      fontFamily: {
        sans: ["var(--f-body)"],
        head: ["var(--f-head)"],
      },
      maxWidth: {
        content: "1100px",
      },
    },
  },
  plugins: [],
};
