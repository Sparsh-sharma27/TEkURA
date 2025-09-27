/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  "#eef5ff",
          100: "#dbeaff",
          200: "#b7d4ff",
          300: "#92bdff",
          400: "#6ea7ff",
          500: "#4a91ff",
          600: "#2e73e6",
          700: "#245ab4",
          800: "#1a4182",
          900: "#112851"
        },
        accent: {
          500: "#10b981"
        }
      },
      boxShadow: {
        soft: "0 10px 25px -10px rgba(0,0,0,0.15)"
      },
      borderRadius: {
        '2xl': '1rem'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}
