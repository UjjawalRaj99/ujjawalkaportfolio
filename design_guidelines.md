# Design Guidelines: Gen-Z Dark-Rave Developer Portfolio

## Design Approach
**Reference-Based**: Drawing inspiration from modern developer portfolios with a distinct dark-rave aesthetic. Think cutting-edge tech brands meets underground electronic music culture—high contrast, neon-soaked, technically impressive.

## Core Visual Identity

### Color Palette
```
Background: #06040a (deep near-black)
Panel/Card: #0b0a10 (slightly lighter black)
Neon Pink: #ff00c8 (primary accent)
Neon Cyan: #00e5ff (secondary accent)
Neon Lime: #a8ff00 (tertiary accent)
Muted Text: #9aa0a6
Primary Text: #e6e7ea
```

### Typography
- **Sans Serif**: 'Inter' for body text, UI elements, and headings
- **Monospace**: 'JetBrains Mono' for code snippets, labels, technical details
- **Hierarchy**: Bold, oversized headings (48-72px) with monospace accent labels, body text 16-18px

### Visual Effects
- **Neon Glow**: Multi-layered box-shadow (0 6px 30px rgba(255,0,200,0.12), 0 4px 12px rgba(0,230,255,0.06))
- **Scanline Texture**: Subtle horizontal line overlay across entire viewport for retro CRT effect
- **Grain**: Light noise texture (opacity 0.03-0.05) on background
- **Card Radius**: 14px rounded corners consistently

## Layout System

### Spacing
Tailwind units: **2, 4, 6, 8, 12, 16, 24** (p-2, m-4, gap-6, py-8, px-12, etc.)

### Grid Structure
- Container max-width: 1280px
- Two-column layouts for Skills/About sections
- Three-column grid for Project cards (responsive: 1 col mobile, 2 col tablet, 3 col desktop)
- Full-width hero section with centered content overlay

## Page-Specific Designs

### Home (Hero)
- **Full viewport height** 3D interactive background (three.js particle field)
- Centered content: Large monospace name/title (72px), subtitle (24px), dual CTA buttons
- Floating neon-outlined cards with subtle parallax on scroll
- Animated mouse-following cursor glow effect

### About
- Two-column split: Left (bio text), Right (profile image with neon border glow)
- Timeline-style education section with connecting neon lines
- Monospace section labels with pink underline accent

### Skills
- Radial/circular progress charts with neon stroke colors
- Skill categories in card grid (3 columns desktop, stacked mobile)
- Animated fill on scroll-into-view
- Icon + skill name + animated progress bar/radial

### Experience
- Vertical timeline with neon connector line (cyan)
- Alternating left/right cards with company logo, role, dates
- Hover state: card lifts with intensified glow
- Monospace dates/duration labels

### Projects
- Masonry-style grid or equal-height cards (3 cols desktop)
- Each card: Project image overlay, title, tech stack tags (neon pill badges)
- Hover: 3D tilt effect (subtle), intensified neon border
- Filter buttons at top (All, Frontend, Fullstack, 3D) with active neon underline
- Click opens modal/detail page with smooth barba transition

### Contact
- Centered form (max-width 600px) with neon-outlined input fields
- Floating labels with cyan accent
- Glowing submit button (pink) with hover scale effect
- Social links as neon icon row below form
- Success/error states with animated neon notifications

## Component Library

### Navigation
- Fixed top navbar: Logo left, links right, hamburger mobile
- Semi-transparent dark background with backdrop blur
- Active link: neon pink underline with slide animation
- Mobile: Full-screen overlay menu with staggered fade-in links

### Buttons
- Primary: Neon pink background, black text, intense glow on hover
- Secondary: Transparent with neon cyan border, cyan text, fill on hover
- Padding: px-8 py-4, rounded-lg, monospace font

### Cards
- Dark panel background (#0b0a10)
- Neon border (1px gradient: pink to cyan)
- Padding: p-6 to p-8
- Hover: Lift (translateY -4px) + intensified glow

### Form Inputs
- Dark background with neon border (default cyan, focus pink)
- Floating labels that animate up on focus
- Error states: red neon glow with shake animation

### Transitions (Barba.js)
- Page exit: Fade out + vertical neon sweep (pink to cyan gradient)
- Page enter: Fade in with slight scale up
- Duration: 600-800ms for smooth feel
- Shared elements (nav/footer) remain fixed during transitions

## Animations
**Use sparingly, only where impactful:**
- Hero 3D scene: Continuous subtle rotation/float
- Skill charts: Animate-in on scroll (staggered)
- Project card hover: 3D tilt (5-10deg max)
- Page transitions: Barba neon sweep
- Cursor: Custom neon trail (optional, performance permitting)

## Accessibility
- All interactive elements: Visible focus rings (neon cyan outline)
- Semantic HTML: nav, main, section, article, footer
- ARIA labels for icon-only buttons
- Keyboard navigation: Tab through all interactive elements
- Color contrast: Ensure text meets WCAG AA on dark backgrounds

## Images
**Hero Section**: No traditional hero image—replaced by three.js interactive 3D particle scene (full viewport)
**About Page**: Profile photo (400x400px) with neon border glow, positioned right column
**Project Cards**: Project screenshots/mockups (16:9 aspect ratio) with gradient overlay for text legibility

## Performance Notes
- Lazy load three.js scene client-side only
- Use next/image for all static images
- Minimize animation frame budgets
- Keep particle count under 1000 for mobile performance

---

**Design Philosophy**: Maximum impact through neon contrast and motion, minimal clutter, technically impressive but performant, unapologetically Gen-Z aesthetic with professional execution.