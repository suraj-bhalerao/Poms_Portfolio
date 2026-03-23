/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0A192F",
        secondary: "#8892B0",
        accent: "#64FFDA",
        surface: "#0F2142"
      },
      fontFamily: {
        heading: ["Sora", "ui-sans-serif", "system-ui"],
        body: ["Manrope", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        card: "0 20px 60px -45px rgba(2, 12, 27, 0.7)"
      }
    }
  },
  plugins: []
};
