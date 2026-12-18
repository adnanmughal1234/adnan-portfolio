/** Theme tokens: change colors / fonts / widths here and they apply site-wide. */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        navy: {
          700: "#1e293b",
          800: "#152033",
          900: "#0a192f",
          950: "#0b1220",
        },
        accent: "#0891b2",
      },
      fontFamily: {
        sans: ["Raleway", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1100px",
      },
    },
  },
  plugins: [],
};
