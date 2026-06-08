# HeroPixelRise - Visual Animation Guide

## Component Layout

```
┌─────────────────────────────────────────────────────────────────┐
│                    [Scroll Progress Bar]                        │ ← Top fixed
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌────────────┐  ┌───────────────────┐  ┌──────────────────┐  │
│  │            │  │                   │  │   50+            │  │
│  │  [1/4]     │  │                   │  │   PROJECTS       │  │
│  │            │  │      🖥️ 3D        │  │                  │  │
│  │  MOHSIN    │  │    Computer       │  │   15+            │  │
│  │  MANZOOR   │  │     Monitor       │  │   TECHNOLOGIES   │  │
│  │  BHAT      │  │                   │  │                  │  │
│  │            │  │   🔶 Cube         │  │   5+             │  │
│  │  Full-Stack│  │   🔵 Sphere       │  │   YEARS EXP      │  │
│  │  Developer │  │   🔺 Pyramid      │  │                  │  │
│  │            │  │                   │  │                  │  │
│  │  Description│  │                   │  │                  │  │
│  │  about Web3│  │                   │  │                  │  │
│  │            │  │                   │  │                  │  │
│  │  [View     │  │                   │  │                  │  │
│  │   Projects]│  │                   │  │                  │  │
│  │  [Contact] │  │                   │  │                  │  │
│  │            │  │                   │  │                  │  │
│  └────────────┘  └───────────────────┘  └──────────────────┘  │
│                                                                 │
│                      W E B 3   D E V                            │ ← Large text
│                                                                 │
│                         ⬇️                                       │
│                      [Explore]                                  │ ← Scroll button
└─────────────────────────────────────────────────────────────────┘
```

## Animation Sequence

### Phase 1: Initial Load (0-1s)

```
Frame 1 (0.0s):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
█████                                      Progress Bar
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Frame 2 (0.1s):
[1/4] ← Fades in from left

Frame 3 (0.3s - 0.8s):
M → O → H → S → I → N
M → A → N → Z → O → O → R
B → H → A → T
(Each character flips in from bottom with 3D rotation)
```

### Phase 2: Content Reveal (0.8-2s)

```
0.8s:  🖥️ Computer scales up with spring bounce
       🔶🔵🔺 3D objects start floating

1.0s:  "WEB3 DEV" appears with gradient animation

1.2s:  "Full-Stack Developer..." title fades in
       (gradient shifts: Orange → Blue → Gold)

1.4s:  Description paragraph fades up

1.6s:  Buttons appear
       [View Projects] ← Magnetic hover enabled
       [Contact Me]

1.8s:  📊 First stat card bounces in
       50+ PROJECTS

2.0s:  📊 Second stat card bounces in
       15+ TECHNOLOGIES

2.2s:  📊 Third stat card bounces in
       5+ YEARS EXP
```

### Phase 3: Interactive State (2s+)

```
Continuous Animations:
• 3D objects floating (6-10s cycles)
• Screen glow pulsing (3s cycle)
• Gradient shifts (5-8s cycles)
• Pixel elements morphing (2s cycles)

On Scroll:
• Progress bar fills
• 3D objects parallax at different speeds
  - Cube 1: -100px
  - Sphere: -200px (fastest)
  - Pyramid: -150px
  - Cube 2: -100px

On Hover:
• Primary button → follows mouse (magnetic)
• 3D objects → scale 1.2x + glow
• Computer → scale 1.05x + rotate -25deg
• Stats cards → lift 5px + enhanced shadow
• Scroll button → scale 1.15x + move down
```

## Animation Details

### 1. Character Reveal Animation

```
Character "M":
┌─────────────────────┐
│  Initial State:     │
│  - opacity: 0       │
│  - y: 50px          │
│  - rotateX: -90deg  │
└─────────────────────┘
         ↓ (Spring animation)
┌─────────────────────┐
│  Final State:       │
│  - opacity: 1       │
│  - y: 0             │
│  - rotateX: 0       │
└─────────────────────┘

Timing: Each +0.04s delay
Spring: damping=12, stiffness=100
```

### 2. Magnetic Button Effect

```
Mouse Position:
     (x, y)
        │
        ↓
┌───────────────────┐
│   [Button]        │ ← Follows at 0.2x speed
│                   │   with spring physics
└───────────────────┘

Mathematics:
dx = (mouseX - buttonCenterX) * 0.2
dy = (mouseY - buttonCenterY) * 0.2

Spring:
stiffness: 150
damping: 15
```

### 3. Parallax Scrolling

```
Scroll Progress: 0% ────────────────► 100%

Object 1 (Cube):
Position: 0px ──────────────► -100px

Object 2 (Sphere):
Position: 0px ──────────────► -200px (fastest)

Object 3 (Pyramid):
Position: 0px ──────────────► -150px

Effect: Creates depth perception
```

### 4. 3D Object Rotation

```
Cube Animation (8s cycle):

Rotation Path:
    0° ──► 180° ──► 360°
     └──────┬──────┘
        rotateY

Vertical Motion:
   ↑ 10px
   │
   ↓ -10px (easeInOut)

Plus: rotateX for 3D depth
```

### 5. Gradient Text Animation

```
Title: "Full-Stack Developer & Blockchain Architect"

Color Stops:
[#ff6b35] [#4a90e2] [#ffd700] [#ff6b35]
    Orange    Blue      Gold    Orange

Animation (5s loop):
Position: 0% ──────────► 100% ──────────► 0%
          ↑                               ↑
    Background slides creating flow effect
```

### 6. Screen Glow Animation

```
Computer Screen (3s cycle):

Glow Intensity:
  30px blur ◄──────────► 50px blur
     ↓                      ↑
  0.5 opacity          0.7 opacity

Color: rgba(74, 144, 226, 0.5-0.7)
Effect: Pulsing blue glow
```

## Interaction States

### Hover States

#### Primary Button
```
Normal:                Hover:
┌──────────────┐      ┌──────────────┐
│ View Projects│  →   │ View Projects│ ← Follows mouse
└──────────────┘      └──────────────┘
                       • Magnetic effect
                       • Spring physics
```

#### 3D Cube
```
Normal:                Hover:
    🔶              →      🔶
  (size: 60px)         (size: 72px)
  (glow: normal)       (glow: enhanced)
                       (brightness: 1.2)
```

#### Stats Card
```
Normal:                Hover:
┌──────────────┐      ┌──────────────┐
│ 50+          │  →   │ 50+          │
│ PROJECTS     │      │ PROJECTS     │ ← Lifted
└──────────────┘      └──────────────┘
(y: 0)                (y: -5px)
(shadow: 20px)        (shadow: 30px)
```

## Color Palette

### Primary Colors
- Orange: `#ff6b35` (Primary action, stats)
- Blue: `#4a90e2` (Screen, secondary)
- Gold: `#ffd700` (Pyramid, accent)

### Gradients
1. **Title**: Orange → Blue → Gold
2. **Bottom Text**: Multi-stop with transparency
3. **Stats Numbers**: Orange → Light Orange
4. **Progress Bar**: Orange → Blue → Gold

### Background
- Light grey: `#e8e8e8`
- Cards: `rgba(255, 255, 255, 0.5)` (glassmorphism)

## Responsive Breakpoints

### Desktop (1200px+)
- Three-column layout
- All animations at full speed
- Magnetic hover enabled

### Tablet (768px - 1200px)
- Two-column, then full-width
- Stats cards in row
- Reduced parallax effect

### Mobile (< 768px)
- Single column
- Centered text
- Touch-friendly interactions
- Reduced animation complexity
- Smaller 3D objects

## Performance Metrics

### Target FPS: 60
- All animations GPU-accelerated
- Uses transform/opacity only
- Smooth spring physics

### Bundle Size:
- TextReveal: ~2KB
- ScrollProgress: ~1KB
- Enhanced animations: ~5KB
- Total impact: ~8KB

### Load Time:
- Initial render: <100ms
- Animation start: <300ms
- Full sequence: 3s

## Accessibility

### Keyboard Navigation
- Tab through buttons
- Enter/Space to activate
- Arrow keys for scrolling

### Screen Readers
- Proper semantic HTML
- ARIA labels where needed
- Text content accessible

### Reduced Motion
Ready for `prefers-reduced-motion` media query:
```scss
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Browser Support

### Fully Supported:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Graceful Degradation:
- Older browsers see static version
- Fallback for backdrop-filter
- Webkit prefixes included

---

**Last Updated**: January 2026
**Component Version**: 2.0 (Enhanced)
**Animation Complexity**: Advanced
