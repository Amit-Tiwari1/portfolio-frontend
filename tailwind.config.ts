import type { Config } from "tailwindcss";

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class", // allows manual theme switching
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config;
