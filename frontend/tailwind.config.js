/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        timber: {
          primary: "#33404A",
          accent: "#D3E65C",
          surface: "#ECEFF1",
          ink: "#1B2227",
        },
      },
      fontFamily: {
        display: ['"Figtree"', "Segoe UI", "system-ui", "sans-serif"],
        sans: ['"Figtree"', "Segoe UI", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
