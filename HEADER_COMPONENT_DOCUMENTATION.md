# Header Component Documentation

## Overview
The Header component is a professional, fully-featured navigation component with glassmorphism design, theme toggle, and comprehensive responsive behavior.

## File Location
- **Component**: `/src/components/layout/Header/Header.tsx`
- **Styles**: `/src/components/layout/Header/Header.module.scss`
- **Barrel Export**: `/src/components/layout/Header/index.ts`

## Features Implemented

### 1. Navigation Menu
- **Logo/Brand**: Animated logo with gradient effect (`<Mohsin />`)
  - Clickable, links to homepage
  - Hover animation with scale effect
  - Gradient color animation on name

- **Navigation Links**:
  - Home (/)
  - About (/about)
  - Projects (/projects)
  - Skills (/skills)
  - Experience (/experience)
  - Contact (/contact)

- **Active Link Highlighting**:
  - Automatically detects current route
  - Highlights active link with cyan color
  - Animated underline for active state

- **Numbered Links**:
  - Each link has a numbered prefix (01., 02., etc.)
  - Uses monospace font for technical aesthetic
  - Numbers change color on hover

### 2. Sticky Header Behavior
- **Initial State**: Transparent background, no blur
- **Scrolled State** (after 50px):
  - Glassmorphism effect with backdrop blur
  - Semi-transparent background
  - Subtle shadow and glow effect
  - Reduced padding for compact appearance
  - Smooth transition between states (0.4s)

### 3. Theme Toggle Integration
- Integrated ThemeToggle component
- Positioned on the right side (desktop) and left side (mobile)
- Smooth theme transitions for all elements
- Beautiful sun/moon icon animation

### 4. Responsive Design

#### Desktop (≥768px)
- Full horizontal navigation bar
- All links visible in row
- Theme toggle on the right
- Hover effects on all links
- Numbered links with underline animation

#### Mobile (<768px)
- Hamburger menu button
- Slide-out navigation drawer from right
- Full-screen overlay with blur
- Staggered animation for menu items
- Touch-friendly link sizes
- Menu footer with attribution

### 5. Animations (Framer Motion)

#### Header Animation
- Fades in from top on page load using `fadeInDown` variant
- Staggered appearance of navigation items

#### Desktop Navigation
- Links slide down with opacity fade-in
- Staggered delay (0.1s between each)
- Hover: Links lift up 2px
- Active: Underline slides in from left

#### Mobile Navigation
- Menu slides in from right with spring physics
- Overlay fades in
- Menu items slide in from right with stagger
- Footer fades in last
- Smooth slide-out on close

#### Logo Animation
- Scale up on hover (1.05x)
- Scale down on tap (0.95x)
- Accent characters glow on hover

### 6. Glassmorphism Design

#### Dark Theme
- Background: `rgba(21, 27, 46, 0.8)` when scrolled
- Backdrop filter: `blur(12px) saturate(180%)`
- Border: Subtle white border with 6% opacity
- Shadow: Multi-layered shadow with cyan glow

#### Light Theme
- Background: `rgba(255, 255, 255, 0.85)` when scrolled
- Backdrop filter: `blur(12px) saturate(180%)`
- Border: Subtle black border with 8% opacity
- Shadow: Softer shadow without glow

### 7. Accessibility Features

#### Keyboard Navigation
- All links and buttons are keyboard accessible
- Focus states with visible outline (2px cyan)
- Tab order follows logical flow
- ARIA labels on buttons

#### Screen Readers
- Proper semantic HTML (`<header>`, `<nav>`)
- ARIA labels: "Open menu" / "Close menu"
- ARIA expanded state on mobile menu button

#### Reduced Motion Support
- Respects `prefers-reduced-motion` media query
- Disables animations for users who prefer reduced motion
- Instant transitions instead of animated ones

#### High Contrast Mode
- Enhanced borders in high contrast mode
- All interactive elements have visible borders

### 8. User Experience Features

#### Body Scroll Lock
- Prevents body scroll when mobile menu is open
- Automatically restores scroll on menu close
- Clean cleanup in useEffect

#### Auto-Close Behavior
- Mobile menu closes when navigating to new route
- Menu closes when clicking overlay
- Menu closes when clicking a link

#### Smooth Scroll
- Smooth scroll to sections on same-page links
- Uses `scrollIntoView` with smooth behavior
- Works for anchor links (e.g., #home)

#### Touch-Friendly
- Large touch targets (min 44px)
- Tap feedback with scale animations
- Swipe-friendly mobile menu

## Styling System

### CSS Custom Properties Used
- `--ctf-primary`: Primary cyan color (#01E6DD)
- `--ctf-primary-rgb`: RGB values for opacity
- `--bg-surface`: Surface background color
- `--bg-surface-rgb`: RGB values for glassmorphism
- `--text-primary`, `--text-secondary`, `--text-tertiary`: Text colors
- `--border-subtle`, `--border-default`: Border colors
- `--font-jetbrains`: Monospace font for logo and numbers

### Breakpoints
- Mobile: < 768px
- Desktop: ≥ 768px
- Large Desktop: ≥ 1280px

### Z-Index Layers
- Header: `z-index: 1000`
- Mobile Overlay: `z-index: 999`
- Mobile Menu: `z-index: 1001`

## Component Props
Currently, the Header component doesn't accept props. All navigation items are defined internally in the `navItems` array.

## How to Customize

### Add/Remove Navigation Items
Edit the `navItems` array in `/src/components/layout/Header/Header.tsx`:

```typescript
const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  // Add more items here
]
```

### Change Logo
Edit the logo JSX in the Header component:

```tsx
<span className={styles.logoText}>
  <span className={styles.logoAccent}>{'<'}</span>
  <span className={styles.logoName}>YourName</span>
  <span className={styles.logoAccent}>{' />'}</span>
</span>
```

### Adjust Scroll Threshold
Change the scroll threshold in the `useMotionValueEvent` hook:

```typescript
useMotionValueEvent(scrollY, 'change', (latest) => {
  setIsScrolled(latest > 50) // Change 50 to your desired value
})
```

### Modify Colors
Update CSS custom properties in `/src/app/globals.scss` or override in `Header.module.scss`.

## Performance Considerations

### Optimizations
- Uses CSS transforms for animations (GPU-accelerated)
- Debounced scroll events via Framer Motion
- Lazy rendering of mobile menu (conditional)
- Minimal re-renders with React hooks

### Bundle Size
- Framer Motion: ~30KB gzipped
- Component code: ~3KB
- Styles: ~2KB

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- iOS Safari 12+
- Android Chrome 80+
- Backdrop filter support required for full glassmorphism effect
- Graceful fallback for older browsers

## Testing Checklist

### Visual Testing
- [ ] Header appears correctly on page load
- [ ] Glassmorphism activates after scrolling
- [ ] Theme toggle works in both themes
- [ ] Active link highlighting works
- [ ] Logo animation works on hover
- [ ] Desktop navigation displays correctly
- [ ] Mobile menu opens and closes smoothly
- [ ] Mobile menu overlay works

### Functional Testing
- [ ] All navigation links work
- [ ] Smooth scroll works for anchor links
- [ ] Mobile menu closes on navigation
- [ ] Body scroll locks when menu open
- [ ] Keyboard navigation works
- [ ] Focus states are visible

### Responsive Testing
- [ ] Test on mobile (< 768px)
- [ ] Test on tablet (768px - 1024px)
- [ ] Test on desktop (> 1024px)
- [ ] Test on ultra-wide (> 1440px)

### Accessibility Testing
- [ ] Keyboard navigation works
- [ ] Screen reader announces elements correctly
- [ ] Focus management works in mobile menu
- [ ] Reduced motion is respected
- [ ] Color contrast passes WCAG AA

## Known Issues & Future Enhancements

### Current Limitations
- Navigation items are hardcoded (could be made configurable via props)
- No support for nested menus/dropdowns
- No search functionality

### Potential Enhancements
- Add dropdown menus for sub-navigation
- Add search bar integration
- Add progress indicator for scroll position
- Add breadcrumbs for deep navigation
- Add keyboard shortcuts (e.g., CMD+K for search)
- Add notification badge support

## Integration with Layout

The Header is integrated into the root layout at `/src/app/layout.tsx`:

```tsx
<ThemeProvider {...}>
  <LenisProvider>
    <Header />
    <div id="root">
      {children}
    </div>
  </LenisProvider>
</ThemeProvider>
```

This ensures the Header appears on all pages and has access to theme context and smooth scroll.

## Troubleshooting

### Issue: Header not appearing
**Solution**: Check that Header is imported in `layout.tsx` and placed inside `ThemeProvider`.

### Issue: Glassmorphism not working
**Solution**: Ensure `--bg-surface-rgb` CSS variable is defined in `globals.scss`.

### Issue: Mobile menu not closing
**Solution**: Check that body scroll lock cleanup is running in `useEffect`.

### Issue: Theme toggle not working
**Solution**: Verify `ThemeProvider` wraps the Header component.

### Issue: Active link not highlighting
**Solution**: Check that `usePathname` hook is working and route structure matches.

## Resources

- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Next.js App Router](https://nextjs.org/docs/app)
- [CSS Modules](https://nextjs.org/docs/app/building-your-application/styling/css-modules)
- [Glassmorphism Design](https://css.glass/)
- [WCAG Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
