/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        netflix: "#e50914",
        ink: "#141414"
      },
      fontFamily: {
        sans: ["Inter", "Arial", "sans-serif"]
      },
      boxShadow: {
        cinematic: "0 22px 60px rgba(0, 0, 0, 0.55)"
      }
    }
  },
  plugins: []
};
