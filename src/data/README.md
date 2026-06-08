# Portfolio Data Guide

## Overview

All your portfolio content is centralized in one file: **`portfolio.ts`**

This makes it easy to update your information, add projects, modify stats, and manage all content from a single location.

---

## 📁 File Structure

```
src/data/
├── portfolio.ts          ← YOUR MAIN DATA FILE (EDIT THIS!)
├── techStack.ts          ← Tech stack for 3D visualization
├── skills.json           ← Skills data (can be replaced by portfolio.ts)
└── README.md             ← This file
```

---

## 🎯 Quick Start - Update Your Content

### 1. **Personal Information**

Edit the `personalInfo` section in `portfolio.ts`:

```typescript
export const personalInfo = {
  name: {
    first: 'Mohsin',        // Your first name
    middle: 'Manzoor',      // Your middle name
    last: 'Bhat',           // Your last name
    full: 'Mohsin Manzoor Bhat',
  },
  title: 'Full-Stack Developer & Blockchain Architect',  // Your title
  email: 'hello@mohsinbhat.com',  // UPDATE THIS!
  phone: '+1 (555) 123-4567',     // UPDATE THIS!
  // ...
}
```

### 2. **Hero Section Stats**

Edit the `heroContent.stats` array:

```typescript
export const heroContent = {
  // ...
  stats: [
    {
      number: '50+',        // Change this number
      label: 'PROJECTS',    // Change this label
      description: '...',   // Change this description
    },
    // Add more stats or modify existing ones
  ],
}
```

### 3. **Add a New Project**

Add to the `projects` array:

```typescript
export const projects = [
  {
    id: 'my-new-project',           // Unique ID
    title: 'My Awesome Project',    // Project name
    slug: 'my-awesome-project',     // URL slug
    category: 'DeFi',               // Category
    featured: true,                 // Show on homepage?
    status: 'live',                 // Status

    description: 'Short description...',
    longDescription: 'Detailed description...',

    technologies: ['Solidity', 'React', 'Next.js'],

    links: {
      live: 'https://your-project.com',
      github: 'https://github.com/you/project',
      demo: 'https://demo.your-project.com',
    },

    stats: {
      tvl: '$1M',
      users: '1,000+',
      // Add relevant stats
    },

    date: {
      start: '2024-01',
      end: '2024-06',
      display: 'January 2024 - June 2024',
    },
  },
  // ... other projects
]
```

### 4. **Add Skills/Technologies**

Edit `skills.categories`:

```typescript
export const skills = {
  categories: [
    {
      id: 'blockchain',
      name: 'Blockchain & Web3',
      color: '#a855f7',
      technologies: [
        { name: 'Solidity', level: 95, yearsOfExperience: 5 },
        { name: 'Your New Skill', level: 80, yearsOfExperience: 2 },
        // Add more...
      ],
    },
  ],
}
```

### 5. **Add Work Experience**

Add to `experience` array:

```typescript
export const experience = [
  {
    id: 'unique-id',
    company: 'Company Name',
    position: 'Your Position',
    location: 'City, Country',
    type: 'Full-time',  // or 'Contract', 'Freelance'

    period: {
      start: '2022-01',
      end: 'present',  // or '2024-01'
      display: 'January 2022 - Present',
    },

    responsibilities: [
      'What you did',
      'Your achievements',
      'Technologies used',
    ],

    technologies: ['React', 'Solidity', 'AWS'],
  },
]
```

### 6. **Add Testimonials**

Add to `testimonials.reviews`:

```typescript
export const testimonials = {
  stats: {
    happyClients: 50,        // UPDATE THESE!
    projectsCompleted: 75,
    averageRating: 4.9,
    yearsOfExperience: 5,
  },

  reviews: [
    {
      id: 'unique-id',
      clientName: 'Client Name',
      role: 'Their Role',
      company: 'Their Company',
      avatar: '/avatars/client.jpg',
      rating: 5,
      quote: 'What they said about you...',
      date: '2024-01',
      featured: true,  // Show on homepage?
    },
  ],
}
```

---

## 🔧 How to Use This Data

### **Import in Components:**

```typescript
// Import specific sections
import { heroContent, projects, skills } from '@/data/portfolio'

// Or import everything
import portfolio from '@/data/portfolio'

// Use in your component
export default function MyComponent() {
  return (
    <div>
      <h1>{heroContent.name.full}</h1>
      {projects.map(project => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}
```

### **Helper Functions Included:**

```typescript
import {
  getAllProjects,
  getFeaturedProjects,
  getProjectBySlug,
  getProjectsByCategory,
  getAllSkills,
  getFeaturedTestimonials,
} from '@/data/portfolio'

// Get all projects
const allProjects = getAllProjects()

// Get only featured projects for homepage
const featured = getFeaturedProjects()

// Get specific project
const project = getProjectBySlug('my-project-slug')

// Get projects by category
const defiProjects = getProjectsByCategory('DeFi')
```

---

## 📝 Content Guidelines

### **Project Data:**

**Required Fields:**
- `id` - Unique identifier
- `title` - Project name
- `slug` - URL-friendly name
- `description` - Short description (1-2 sentences)
- `technologies` - Array of tech used
- `category` - DeFi, NFT, DAO, dApp, etc.

**Optional Fields:**
- `featured` - Show on homepage (true/false)
- `status` - 'live', 'in-progress', 'archived'
- `links` - Live site, GitHub, demo
- `images` - Screenshots and thumbnail
- `stats` - Project metrics (TVL, users, etc.)
- `highlights` - Key features
- `challenges` - Problems solved
- `solution` - How you solved them

### **Skill Levels:**

- **90-100**: Expert (5+ years)
- **80-89**: Advanced (3-5 years)
- **70-79**: Intermediate (2-3 years)
- **60-69**: Competent (1-2 years)
- **50-59**: Learning (< 1 year)

### **Testimonial Ratings:**

- **5 stars**: Exceptional
- **4 stars**: Great
- **3 stars**: Good
- **2 stars**: Fair (probably don't include)
- **1 star**: Poor (don't include)

---

## 🎨 Customization Tips

### **Hero Stats:**

Keep stats impressive but honest:
- Projects: Count real projects (personal + professional)
- Technologies: Count technologies you're comfortable with
- Years: Professional experience in the field
- Certifications: Actual certifications earned

### **Project Order:**

Projects are displayed in the order they appear in the array. Put your best/most recent projects first!

### **Featured vs All:**

- `featured: true` - Shows on homepage
- `featured: false` - Only on Projects page

Use featured for your top 3-6 projects.

### **Categories:**

Suggested categories:
- **DeFi** - Decentralized Finance
- **NFT** - Non-Fungible Tokens
- **DAO** - Decentralized Autonomous Organization
- **dApp** - Decentralized Application
- **Infra** - Infrastructure/Tools
- **Game** - Blockchain Gaming
- **Social** - Social/Community platforms

---

## 🚀 Migration Guide

### **If you have existing data files:**

1. **Move data from old files:**
   ```typescript
   // Old: src/data/projects.json
   // New: Add to projects array in portfolio.ts

   // Old: src/data/skills.json
   // New: Add to skills.categories in portfolio.ts
   ```

2. **Update imports:**
   ```typescript
   // Old:
   import { projects } from '@/data/projects'

   // New:
   import { projects } from '@/data/portfolio'
   ```

3. **Use helper functions:**
   ```typescript
   // Instead of filtering manually:
   const featured = projects.filter(p => p.featured)

   // Use helper:
   import { getFeaturedProjects } from '@/data/portfolio'
   const featured = getFeaturedProjects()
   ```

---

## ✅ Checklist - Update Your Content

Use this checklist to ensure you've personalized everything:

### **Personal Info:**
- [ ] Update name
- [ ] Update title/position
- [ ] Update email
- [ ] Update phone number
- [ ] Update location
- [ ] Update social media links
- [ ] Add profile photo

### **Hero Section:**
- [ ] Verify stats numbers
- [ ] Update descriptions
- [ ] Customize tagline
- [ ] Update CTA button text/links

### **Projects:**
- [ ] Add your real projects
- [ ] Add project images
- [ ] Add live links
- [ ] Add GitHub repos
- [ ] Write descriptions
- [ ] Mark featured projects
- [ ] Add project stats

### **Skills:**
- [ ] List all your technologies
- [ ] Set realistic skill levels
- [ ] Update years of experience
- [ ] Add new categories if needed

### **Experience:**
- [ ] Add all work experience
- [ ] Add freelance projects
- [ ] List responsibilities
- [ ] Highlight achievements
- [ ] Update dates

### **Testimonials:**
- [ ] Add real client testimonials
- [ ] Add client avatars
- [ ] Update stats bar
- [ ] Request testimonials from clients

### **Contact:**
- [ ] Update contact email
- [ ] Update availability status
- [ ] Set working hours
- [ ] Add preferred contact method

### **SEO:**
- [ ] Update meta title
- [ ] Update meta description
- [ ] Add keywords
- [ ] Add OG image
- [ ] Update social handles

---

## 💡 Pro Tips

1. **Keep it Updated**: Review and update quarterly
2. **Be Honest**: Don't inflate numbers or skills
3. **Show Impact**: Use metrics (users, TVL, performance improvements)
4. **Use Action Verbs**: "Built", "Architected", "Deployed", "Optimized"
5. **Tell Stories**: Explain challenges and solutions
6. **Quality over Quantity**: Better to have 10 great projects than 50 mediocre ones
7. **Keep Learning**: Add new skills as you learn them
8. **Get Testimonials**: Ask clients after successful projects

---

## 🔄 Regular Maintenance

**Monthly:**
- [ ] Add new projects
- [ ] Update skill levels
- [ ] Check all links work

**Quarterly:**
- [ ] Update stats
- [ ] Add new testimonials
- [ ] Review content accuracy

**Yearly:**
- [ ] Major content refresh
- [ ] Update profile photo
- [ ] Review entire portfolio

---

## 📞 Need Help?

If you need to add new fields or customize the structure:

1. Edit `portfolio.ts` - add your new fields
2. Update TypeScript interfaces if using types
3. Update components to use new fields
4. Test in both light and dark modes

---

**Your portfolio data is now centralized and easy to manage!** 🎉

Edit `/src/data/portfolio.ts` to update any content across your entire portfolio.
