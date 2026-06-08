# How to Update Your Portfolio Content

## 📝 Quick Guide

All your portfolio content is now in **ONE FILE** for easy updates:

**Location:** `/src/data/portfolio.ts`

---

## 🎯 What You Need to Update

### ✅ **Priority Updates** (Do These First!)

1. **Personal Contact Info**
   - Line 18: Your email
   - Line 19: Your phone number
   - Line 21-22: Your location

2. **Social Media Links**
   - Line 123-148: GitHub, LinkedIn, Twitter URLs
   - Update with your actual profile URLs

3. **Hero Stats** (Currently showing)
   - 50+ Projects
   - 15+ Technologies  
   - 5+ Years Experience
   - Line 65-83: Update these numbers to match YOUR reality

4. **Projects**
   - Line 213+: Replace example projects with YOUR real projects
   - Add project images (screenshots)
   - Add live links and GitHub repos
   - Write real descriptions

5. **Work Experience**
   - Line 346+: Add YOUR actual work history
   - Update company names, dates, responsibilities
   - Add your achievements

---

## 📄 File Sections

The `portfolio.ts` file contains:

1. **Personal Info** (Line 13+)
2. **Hero Content** (Line 39+)
3. **Social Links** (Line 123+)
4. **Skills** (Line 149+)
5. **Projects** (Line 213+)
6. **Experience** (Line 346+)
7. **Education** (Line 433+)
8. **Certifications** (Line 455+)
9. **Testimonials** (Line 478+)
10. **About Me** (Line 555+)
11. **Services** (Line 588+)
12. **Contact** (Line 656+)
13. **SEO** (Line 681+)

---

## 🚀 How to Use This Data

### **In Your Components:**

```typescript
// Import what you need
import { heroContent, projects, skills } from '@/data/portfolio'

// Use in your component
export default function MyPage() {
  return (
    <div>
      <h1>{heroContent.name.line1}</h1>
      {projects.map(project => (
        <div key={project.id}>{project.title}</div>
      ))}
    </div>
  )
}
```

### **Helper Functions Available:**

```typescript
import {
  getAllProjects,          // Get all projects
  getFeaturedProjects,     // Get only featured
  getProjectBySlug,        // Get specific project
  getFeaturedTestimonials, // Get featured testimonials
} from '@/data/portfolio'
```

---

## ✏️ Common Updates

### **Update Your Name in Hero:**

```typescript
// Line 50-54
name: {
  line1: 'YOUR',
  line2: 'NAME',
  line3: 'HERE',
},
```

This will show in the character-by-character reveal animation.

### **Update Stats:**

```typescript
// Line 65-83
stats: [
  {
    number: '100+',              // Your number
    label: 'YOUR METRIC',        // What it measures
    description: 'What it means...',
  },
]
```

### **Add a Project:**

```typescript
// Add to projects array
{
  id: 'project-id',
  title: 'Project Name',
  slug: 'project-name',
  category: 'DeFi',
  featured: true,
  description: 'What it does...',
  technologies: ['Solidity', 'React'],
  links: {
    live: 'https://...',
    github: 'https://github.com/...',
  },
  date: {
    start: '2024-01',
    end: '2024-06',
    display: 'January 2024 - June 2024',
  },
}
```

---

## 🎨 Where This Data Appears

### **Hero Section** (`HeroPixelRise`)
- Uses: `heroContent.name`, `heroContent.stats`, `heroContent.description`

### **TechStack Section**
- Uses: `skills.categories` (currently uses separate techStack.ts)
- Can be migrated to use portfolio.ts

### **Projects Page**
- Uses: `projects` array
- Featured projects on homepage

### **About Page**
- Uses: `about` section

### **Experience Page**
- Uses: `experience` array

### **Contact Page**
- Uses: `contact` section

### **Testimonials**
- Uses: `testimonials.reviews` and `testimonials.stats`

---

## 💾 **IMPORTANT: Save Your Changes!**

After editing `portfolio.ts`:

1. **Save the file** (Cmd/Ctrl + S)
2. **Refresh browser** - Changes will hot-reload
3. **Check both themes** - Light and dark mode
4. **Test on mobile** - Resize browser window

---

## 🎯 **Must-Update Items**

Before deploying, you MUST update:

✅ **Contact Info:**
- Email: `hello@mohsinbhat.com` → YOUR EMAIL
- Phone: `+1 (555) 123-4567` → YOUR PHONE

✅ **Social Links:**
- GitHub: `https://github.com/yourusername` → YOUR GITHUB
- LinkedIn: `https://linkedin.com/in/yourusername` → YOUR LINKEDIN
- Twitter: `https://twitter.com/yourusername` → YOUR TWITTER

✅ **Domain/URL:**
- `siteConfig.domain`: 'mohsinbhat.com' → YOUR DOMAIN
- `siteConfig.url`: 'https://mohsinbhat.com' → YOUR URL

✅ **Projects:**
- Replace example projects with YOUR projects
- Add real images and links

✅ **Experience:**
- Add YOUR work history

---

## 📖 Full Documentation

For detailed guides, see:
- `/src/data/README.md` (this file)
- `/src/data/portfolio.ts` (the data file itself - has inline comments)

---

**Start by updating your email and social links, then gradually add your real projects and experience!**

Good luck! 🚀
