# GlassCard Component

A modern, customizable glassmorphic card component system with multiple variants, blur levels, and interactive states.

## Features

- **Multiple Variants**: Default, gradient, cyber, and terminal styles
- **Customizable Blur**: Four blur levels (sm, md, lg, xl)
- **Interactive States**: Glow, lift, and scale hover effects
- **Border Options**: Subtle, default, bold, gradient, or none
- **Opacity Levels**: Low, medium, and high transparency
- **Compound Components**: Header, Body, and Footer sub-components
- **Animation Support**: Built-in Framer Motion animations
- **TypeScript**: Full type safety with comprehensive interfaces
- **Accessibility**: Keyboard navigation and focus states
- **Responsive**: Mobile-first design with responsive adjustments

## Installation

The component is already installed in your project. Simply import it:

```tsx
import GlassCard, { GlassCardHeader, GlassCardBody, GlassCardFooter } from '@/components/ui/GlassCard'
```

## Basic Usage

### Simple Card

```tsx
<GlassCard>
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</GlassCard>
```

### With Variants

```tsx
{/* Default glass effect */}
<GlassCard variant="default">
  <p>Clean, minimal glass effect</p>
</GlassCard>

{/* Gradient variant */}
<GlassCard variant="gradient">
  <p>Subtle RGB gradient</p>
</GlassCard>

{/* Cyber variant */}
<GlassCard variant="cyber">
  <p>Green cyberpunk aesthetic</p>
</GlassCard>

{/* Terminal variant */}
<GlassCard variant="terminal">
  <p>Monospace terminal style</p>
</GlassCard>
```

### With Blur Levels

```tsx
<GlassCard blur="sm">Small blur (4px)</GlassCard>
<GlassCard blur="md">Medium blur (8px)</GlassCard>
<GlassCard blur="lg">Large blur (12px)</GlassCard>
<GlassCard blur="xl">Extra large blur (16px)</GlassCard>
```

### Interactive Cards

```tsx
{/* Glow on hover */}
<GlassCard interactive hover="glow">
  <p>Glows with green light</p>
</GlassCard>

{/* Lift on hover */}
<GlassCard interactive hover="lift">
  <p>Lifts up on hover</p>
</GlassCard>

{/* Scale on hover */}
<GlassCard interactive hover="scale">
  <p>Scales up on hover</p>
</GlassCard>
```

### With Compound Components

```tsx
<GlassCard variant="gradient" blur="lg">
  <GlassCardHeader>
    <h3>Card Title</h3>
    <p>Subtitle</p>
  </GlassCardHeader>

  <GlassCardBody>
    <p>Main content goes here</p>
  </GlassCardBody>

  <GlassCardFooter>
    <button>Action Button</button>
  </GlassCardFooter>
</GlassCard>
```

### Animated Entry

```tsx
<GlassCard
  variant="cyber"
  animate
  interactive
  hover="glow"
>
  <p>Fades in and slides up</p>
</GlassCard>
```

## API Reference

### GlassCard Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'gradient' \| 'cyber' \| 'terminal'` | `'default'` | Visual style variant |
| `blur` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Backdrop blur intensity |
| `interactive` | `boolean` | `false` | Enable click/tap interactions |
| `hover` | `'glow' \| 'lift' \| 'scale' \| 'none'` | `'none'` | Hover effect type |
| `border` | `'subtle' \| 'default' \| 'bold' \| 'gradient' \| 'none'` | `'default'` | Border style |
| `opacity` | `'low' \| 'medium' \| 'high'` | `'medium'` | Background opacity level |
| `rounded` | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'lg'` | Border radius size |
| `animate` | `boolean` | `false` | Enable entry animation |
| `noPadding` | `boolean` | `false` | Remove default padding |
| `className` | `string` | `''` | Additional CSS classes |

### Compound Components

All compound components accept `children` and `className` props:

- **GlassCardHeader**: Card header section with bottom border
- **GlassCardBody**: Main content area (flex-grows)
- **GlassCardFooter**: Card footer section with top border

## Advanced Examples

### Project Card

```tsx
<GlassCard
  variant="cyber"
  blur="lg"
  interactive
  hover="lift"
  border="gradient"
  animate
>
  <GlassCardHeader>
    <h3 className="text-xl font-bold text-ctf-primary">
      Project Name
    </h3>
    <p className="text-sm text-fg-muted">Description</p>
  </GlassCardHeader>

  <GlassCardBody>
    <p className="mb-4">Project details...</p>
    <div className="flex gap-2">
      {/* Technology tags */}
    </div>
  </GlassCardBody>

  <GlassCardFooter>
    <div className="flex gap-3">
      <button>View</button>
      <button>GitHub</button>
    </div>
  </GlassCardFooter>
</GlassCard>
```

### Stats Card

```tsx
<GlassCard
  variant="terminal"
  blur="md"
  hover="scale"
  interactive
>
  <div className="text-center">
    <div className="text-4xl font-bold text-ctf-primary">
      1,337
    </div>
    <div className="text-sm text-fg-muted">
      Challenges Solved
    </div>
  </div>
</GlassCard>
```

### Custom Styling

```tsx
<GlassCard
  variant="gradient"
  blur="xl"
  border="gradient"
  rounded="xl"
  interactive
  hover="lift"
  className="shadow-2xl custom-class"
>
  {/* Content */}
</GlassCard>
```

## Styling System

The component uses SCSS modules with these features:

- **Backdrop Filter**: For glass blur effect (with Safari fallback)
- **CSS Custom Properties**: For theming support
- **Smooth Transitions**: All state changes are animated
- **GPU Acceleration**: Uses `transform` and `opacity` for 60fps
- **Responsive**: Mobile-first with breakpoint adjustments

## Theming

The component automatically adapts to light/dark themes via CSS custom properties:

- Light theme: Semi-transparent white backgrounds
- Dark theme: Semi-transparent dark backgrounds

Custom theme colors from `globals.scss` are used:
- `--ctf-primary` (#00ff41)
- `--ctf-secondary` (#01E6DD)
- `--ctf-tertiary` (#FE8FEB)

## Browser Support

- Modern browsers with backdrop-filter support
- Fallback styles for Safari and older browsers
- Uses -webkit- prefixes for maximum compatibility

## Performance

- Uses `will-change` for optimized animations
- GPU-accelerated transforms
- Lazy loading of animation states
- Minimal repaints and reflows

## Accessibility

- Keyboard navigation support
- Focus-visible outline for interactive cards
- Semantic HTML structure
- ARIA-friendly (works with screen readers)

## Examples File

See `GlassCard.examples.tsx` for comprehensive usage examples including:
- Basic variants
- Interactive states
- Compound components
- Project cards
- Stats cards
- Grid layouts

## Best Practices

1. **Performance**: Use `animate` sparingly, only on cards that enter the viewport
2. **Blur Levels**: Higher blur = more GPU usage, use appropriately
3. **Interactive**: Only set `interactive` if the card is clickable
4. **Compound Components**: Use for consistent spacing and structure
5. **Custom Classes**: Add via `className` prop, don't modify module styles directly

## Common Patterns

### Feature Grid
```tsx
<div className="grid gap-4 md:grid-cols-3">
  {features.map(feature => (
    <GlassCard key={feature.id} variant="gradient" hover="glow" interactive>
      {/* Feature content */}
    </GlassCard>
  ))}
</div>
```

### Hero Card
```tsx
<GlassCard
  variant="cyber"
  blur="xl"
  border="gradient"
  rounded="xl"
  className="max-w-2xl mx-auto"
>
  {/* Hero content */}
</GlassCard>
```

### Nested Cards
```tsx
<GlassCard variant="default" blur="lg">
  <GlassCard variant="terminal" blur="sm" noPadding className="mt-4">
    {/* Nested content */}
  </GlassCard>
</GlassCard>
```
