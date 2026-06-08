import { Metadata } from 'next'
import { SITE_CONFIG } from './constants'

interface SEOProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: 'website' | 'article' | 'profile'
  publishedTime?: string
  modifiedTime?: string
  tags?: string[]
}

/**
 * Generate comprehensive SEO metadata for pages
 * Includes Open Graph, Twitter Cards, and standard meta tags
 */
export function generateSEO({
  title,
  description = SITE_CONFIG.description,
  image = `${SITE_CONFIG.url}/og-image.png`,
  url = SITE_CONFIG.url,
  type = 'website',
  publishedTime,
  modifiedTime,
  tags,
}: SEOProps = {}): Metadata {
  const pageTitle = title ? `${title} - ${SITE_CONFIG.name}` : SITE_CONFIG.title

  return {
    title: pageTitle,
    description,
    keywords: tags || SITE_CONFIG.keywords,
    authors: [{ name: SITE_CONFIG.name }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,

    // Open Graph
    openGraph: {
      type,
      locale: 'en_US',
      url,
      title: pageTitle,
      description,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
    },

    // Twitter Card
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description,
      images: [image],
      creator: '@mohsinbhat',
      site: '@mohsinbhat',
    },

    // Additional Meta Tags
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },

    // Verification
    verification: {
      google: 'your-google-verification-code',
      // yandex: 'your-yandex-verification-code',
      // bing: 'your-bing-verification-code',
    },

    // Alternate Languages (if you add i18n later)
    alternates: {
      canonical: url,
    },

    // Category
    category: 'technology',
  }
}

/**
 * Generate viewport configuration
 */
export function generateViewport() {
  return {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    themeColor: [
      { media: '(prefers-color-scheme: light)', color: '#ffffff' },
      { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
    ],
  }
}

/**
 * Generate JSON-LD structured data for a person (portfolio owner)
 */
export function generatePersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    image: `${SITE_CONFIG.url}/profile.jpg`,
    jobTitle: 'Full-Stack Developer & Blockchain Architect',
    worksFor: {
      '@type': 'Organization',
      name: 'Freelance',
    },
    sameAs: [
      'https://github.com/yourusername',
      'https://linkedin.com/in/yourusername',
      'https://twitter.com/yourusername',
    ],
    knowsAbout: [
      'Web3',
      'Blockchain',
      'Smart Contracts',
      'React',
      'Next.js',
      'TypeScript',
      'Solidity',
      'Ethereum',
    ],
  }
}

/**
 * Generate JSON-LD structured data for a website
 */
export function generateWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    publisher: {
      '@type': 'Person',
      name: SITE_CONFIG.name,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_CONFIG.url}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }
}

/**
 * Generate JSON-LD structured data for a project/article
 */
export function generateProjectSchema(project: {
  name: string
  description: string
  technologies: string[]
  gitHubUrl?: string
  liveUrl?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.name,
    description: project.description,
    programmingLanguage: project.technologies,
    codeRepository: project.gitHubUrl,
    url: project.liveUrl,
    author: {
      '@type': 'Person',
      name: SITE_CONFIG.name,
    },
  }
}
