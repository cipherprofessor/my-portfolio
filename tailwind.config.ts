import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: "selector", // v4 uses "selector" instead of ["class"]
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
}

export default config
