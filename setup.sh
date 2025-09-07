#!/bin/bash

# === 1. Create Next.js Project (with TS + App Router) ===
npx create-next-app@latest web3-portfolio --typescript --eslint --app --src-dir --import-alias "@/*"

cd web3-portfolio

# === 2. Install TailwindCSS ===
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Configure Tailwind (content paths for App Router + src)
cat > tailwind.config.ts <<EOL
import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
export default config
EOL

# Add Tailwind imports in globals.css
cat > src/app/globals.css <<EOL
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom global styles */
body {
  @apply bg-white text-black;
}
EOL

# === 3. Install SCSS Modules Support ===
npm install sass

# Example SCSS Module
mkdir -p src/styles
cat > src/styles/Home.module.scss <<EOL
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  font-size: 1.5rem;
}
EOL

# === 4. Install shadcn/ui ===
npx shadcn-ui@latest init -y
npm install class-variance-authority tailwind-variants lucide-react

# Add one example shadcn button
npx shadcn-ui@latest add button

# === 5. Replace Home Page with Example (TSX + Tailwind + SCSS + shadcn) ===
cat > src/app/page.tsx <<EOL
import styles from "@/styles/Home.module.scss"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className={styles.container}>
      <h1 className="text-4xl font-bold mb-4">🚀 Web3 Portfolio</h1>
      <p className="mb-6 text-lg text-gray-600">Next.js + Tailwind + shadcn + SCSS setup ready!</p>
      <Button>Get Started</Button>
    </main>
  )
}
EOL

# === 6. Start Dev Server ===
npm run dev
