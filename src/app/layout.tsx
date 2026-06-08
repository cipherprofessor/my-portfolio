import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Orbitron } from 'next/font/google'
import { ThemeProvider } from 'next-themes'
import LenisProvider from '@/components/providers/LenisProvider'
import Header from '@/components/layout/Header'
import { generateSEO, generateViewport, generatePersonSchema, generateWebsiteSchema } from '@/lib/seo'
import './globals.scss'

// Primary font (body text) - optimized with preload
const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
})

// Display font (headings, titles) - optimized
const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '900'],
  variable: '--font-orbitron',
  display: 'swap',
  preload: true,
})

// Monospace font (code, terminal) - not critical, load later
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
  preload: false,
})

// Comprehensive SEO metadata with Open Graph and Twitter Cards
export const metadata: Metadata = generateSEO()

// Viewport configuration (separated per Next.js 15 requirements)
export const viewport: Viewport = generateViewport()

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const personSchema = generatePersonSchema()
  const websiteSchema = generateWebsiteSchema()

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className={`${inter.variable} ${orbitron.variable} ${jetbrainsMono.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          themes={['light', 'dark']}
          storageKey="cyberfort-theme"
        >
          <LenisProvider>
            <Header />
            <div id="root">
              {children}
            </div>
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}