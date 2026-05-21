/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require("nativewind/preset")],
  darkMode: "class",
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        antique: "#FAEBD7",
        puce: "#CC8899",
        cream: "#FFF5EA",
        blush: "#F7D6DA",
        rose: "#C97B87",
      },
    },
  },
  plugins: [],
};
