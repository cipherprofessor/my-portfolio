export interface BlogPost {
  slug: string
  title: string
  description: string
  date: string
  lastModified?: string
  category: string
  tags: string[]
  author: {
    name: string
    avatar?: string
  }
  coverImage?: string
  readingTime: string
  featured?: boolean
  published: boolean
}

export interface BlogPostWithContent extends BlogPost {
  content: string
}

export type BlogCategory =
  | 'all'
  | 'security'
  | 'development'
  | 'architecture'
  | 'devops'
  | 'tutorial'
  | 'insights'

export interface BlogMetadata {
  totalPosts: number
  categories: {
    name: string
    count: number
    slug: BlogCategory
  }[]
  tags: {
    name: string
    count: number
  }[]
}
