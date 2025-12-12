import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#FF6B6B",
          dark: "#EE5A6F",
        },
        secondary: {
          DEFAULT: "#4ECDC4",
          dark: "#45B7B8",
        },
      },
    },
  },
  plugins: [],
};
export default config;


