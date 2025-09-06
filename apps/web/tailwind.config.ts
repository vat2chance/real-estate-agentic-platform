import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { 
    extend: {
      screens: {
        '3xl': '1920px',
        '4xl': '2560px',
      }
    } 
  },
  plugins: [],
} satisfies Config;
