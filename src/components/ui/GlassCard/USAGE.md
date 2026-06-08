# GlassCard Quick Usage Guide

## Import

```tsx
import GlassCard, {
  GlassCardHeader,
  GlassCardBody,
  GlassCardFooter
} from '@/components/ui/GlassCard'
```

## Quick Start

### Basic Card
```tsx
<GlassCard>
  <p>Simple glass card</p>
</GlassCard>
```

### Interactive Card with Glow
```tsx
<GlassCard variant="cyber" interactive hover="glow" blur="lg">
  <h3>Cyber Card</h3>
  <p>Glows on hover</p>
</GlassCard>
```

### Full-Featured Card
```tsx
<GlassCard
  variant="gradient"
  blur="lg"
  interactive
  hover="lift"
  border="gradient"
  animate
>
  <GlassCardHeader>
    <h3>Title</h3>
  </GlassCardHeader>

  <GlassCardBody>
    <p>Content</p>
  </GlassCardBody>

  <GlassCardFooter>
    <button>Action</button>
  </GlassCardFooter>
</GlassCard>
```

## Common Patterns

### Project Card
```tsx
<GlassCard variant="cyber" blur="lg" interactive hover="lift">
  <GlassCardHeader>
    <h3 className="text-xl font-bold text-ctf-primary">Project Name</h3>
  </GlassCardHeader>

  <GlassCardBody>
    <p>Description...</p>
  </GlassCardBody>

  <GlassCardFooter>
    <button className="btn-primary">View Project</button>
  </GlassCardFooter>
</GlassCard>
```

### Stats Card
```tsx
<GlassCard variant="terminal" hover="scale" interactive>
  <div className="text-center">
    <div className="text-4xl font-bold text-ctf-primary">42</div>
    <div className="text-sm text-fg-muted">Metric Name</div>
  </div>
</GlassCard>
```

### Feature Grid
```tsx
<div className="grid gap-4 md:grid-cols-3">
  {features.map(feature => (
    <GlassCard
      key={feature.id}
      variant="gradient"
      hover="glow"
      interactive
      animate
    >
      <h4>{feature.title}</h4>
      <p>{feature.description}</p>
    </GlassCard>
  ))}
</div>
```

## Props Reference

| Prop | Options | Default | Description |
|------|---------|---------|-------------|
| `variant` | default, gradient, cyber, terminal | default | Visual style |
| `blur` | sm, md, lg, xl | md | Blur intensity |
| `hover` | glow, lift, scale, none | none | Hover effect |
| `interactive` | boolean | false | Enable interactions |
| `border` | subtle, default, bold, gradient, none | default | Border style |
| `opacity` | low, medium, high | medium | Background opacity |
| `rounded` | sm, md, lg, xl, full | lg | Border radius |
| `animate` | boolean | false | Entry animation |

## Best Combinations

### Cyberpunk Style
```tsx
variant="cyber"
blur="lg"
border="gradient"
hover="glow"
interactive
```

### Elegant Minimal
```tsx
variant="default"
blur="md"
border="subtle"
hover="lift"
```

### Terminal/Hacker
```tsx
variant="terminal"
blur="sm"
border="bold"
hover="scale"
```

### Maximum Impact
```tsx
variant="gradient"
blur="xl"
border="gradient"
hover="glow"
interactive
animate
```

## Tips

1. Use `animate` for cards that enter the viewport
2. Higher blur = more GPU usage (use sparingly)
3. Set `interactive` only for clickable cards
4. Combine `hover` effects with `interactive` for best UX
5. Use compound components (Header/Body/Footer) for consistent spacing

## Demo

To see all variants in action, import the demo component:

```tsx
import GlassCardDemo from '@/components/ui/GlassCard/GlassCard.demo'

<GlassCardDemo />
```
