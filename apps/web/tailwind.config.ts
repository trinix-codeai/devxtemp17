import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        sunrise: {
          50: "#FFF2E5",
          100: "#FFE0CC",
          200: "#FFC299",
          300: "#FFA366",
          400: "#FF8540",
          500: "#FF7F4A",
          600: "#E66A3A",
          700: "#CC552A",
          800: "#B3401A",
          900: "#992B0A"
        },
        tide: {
          400: "#4A9EFF",
          500: "#3385FF",
          700: "#2159B3"
        }
      }
    }
  },
  plugins: []
};

export default config;