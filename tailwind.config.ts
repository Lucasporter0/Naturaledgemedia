
import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0f0e0e", // deep charcoal
        foreground: "#F7F5F2", // warm ivory
        primary: "#3B6E4D",    // forest green
        accent: "#A67C52",     // warm tan
        muted: "#6B5F52",      // taupe
        ring: "#B0A999",       // subtle sage ring
        card: "#151312",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.25)",
      },
      borderRadius: {
        "2xl": "1.25rem",
      }
    },
  },
  plugins: [],
}
export default config
