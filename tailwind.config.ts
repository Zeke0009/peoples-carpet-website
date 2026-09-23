import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#171717",
        ivory: "#F4F0E8",
        sand: "#D8CDBD",
        taupe: "#A99D8D",
        // Secondary text on ivory. Taupe alone is too light for body copy (contrast), so it is kept for lines and dark backgrounds.
        ink: { soft: "#55504A" },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "Times New Roman", "serif"],
        sans: ['"Inter Variable"', "Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      letterSpacing: { label: "0.16em", wordmark: "0.22em" },
      transitionTimingFunction: { editorial: "cubic-bezier(0.22, 1, 0.36, 1)" },
      maxWidth: { page: "1560px" },
    },
  },
  plugins: [],
};

export default config;
