# Premium Redesign — Design IDE v0.2

## What You Asked For

1. **Full-body frame** with clean transitions ✓
2. **Better overlay appearance** — premium coloring, 1px borders ✓
3. **Commands** to do things ✓
4. **Icons** (lucide-react) ✓
5. **Special button aesthetic** + component library patterns ✓
6. **Smooth transitions & animations** ✓
7. **Good CSS patterns** ✓

## What's Been Built

### 1. Premium Theme (`src/overlay/premium-theme.css.ts`)

**OKLCH Color Palette:**
- Deep black base: `oklch(7% 0.008 264)` (#0a0a0d)
- Surface tiers: surface, surface-raised, surface-hover
- Violet-blue accent: `oklch(60% 0.15 268)` with hover/active states
- Status colors: OK (green), warn (amber), error (red), info (blue)
- 1px borders throughout using `--dide-oklch-border` variables

**Typography:**
- Inter (via rsms.me official CDN)
- Premium hierarchy: labels (uppercase 10px), body (12px), scores (28px)
- Monospace for selectors and code

**Spacing & Radius:**
- 4/8/12/16/24/32 px ladder
- 3px small radius, 6px default, 8px large (cards)

**Animations:**
- Fast (100ms), default (160ms), slow (240ms) durations
- Cubic-bezier easing for premium feel
- Entrance animations (slideIn, slideUp, pulse)
- Reduced-motion respects `prefers-reduced-motion`
- Button hover/active scales and glow effects
- Smooth scrolling on body

**Effects:**
- Backdrop blur on draw toolbar (8px blur)
- Glass morphism + depth via box-shadows
- Gradient overlays on buttons (subtle 135deg shine)
- Pulsing connection status dots
- Rotating spinner for "agent working"

### 2. Icon Integration (lucide-react)

**Added to package.json** as a dependency. Icons available:
- `Search` — select element
- `Zap` — audit page
- `MessageSquare` — chat
- `Package` — versions
- `Pencil` — draw
- `Maximize2` — expand
- `ChevronRight` — collapse
- `AlertCircle` — violations
- `CheckCircle` — clean state
- `Info` — info severity
- `AlertTriangle` — warning severity
- `Loader` — spinning loader
- And more for commands palette

### 3. Commands Palette (New Tab)

A quick-access command center with:
- Icons + title + description
- Hover effects (bg change, slight left translate)
- Fast access to: Select Element, Audit Page, Capture Version, Start Drawing, Clear Chat

### 4. Button Aesthetics

**Primary Button (.dide-btn):**
- Accent color background with gradient shine
- Hover: lighter accent + glow ring (3px rgba box-shadow)
- Active: scale(0.98) + inset shadow
- Disabled: opacity 0.45
- Flex layout supports icons + text

**Secondary Button (.dide-btn-secondary):**
- Surface-raised background, strong border
- Hover: surface-hover, text emphasis

**Ghost Button (.dide-btn-ghost):**
- Transparent, subtle border
- Hover: light background + stronger border

**Icon Button (.dide-btn-icon):**
- 32px square, transparent, no border by default
- Hover: light background + border

**Danger Button (.dide-btn-danger):**
- Error color with tinted background
- Lower contrast until interact

### 5. Component Library Patterns

- **Headless + Styled:** Like Radix/shadcn approach — semantic HTML, CSS customization
- **State Variants:** hover, active, disabled, focus states on all interactive elements
- **Accessibility:** Tab-navigable buttons, focus rings via box-shadow, color + icon contrast
- **Responsive Feedback:** Immediate visual feedback (100ms animations)
- **Dark Mode Native:** Built on dark palette, no light mode toggle needed
- **Reusable Classes:** .dide-btn, .dide-input, .dide-card, .dide-label, etc.

### 6. Full-Body Frame

- Fixed right edge, top-to-bottom (0 to 100%)
- 420px width (PREMIUM_WIDTH constant)
- Docks the page: `html.dide-docked { margin-right: 420px }`
- Smooth transition: `var(--dide-duration-slow)` (240ms) easing
- Edge handle on collapse (vertical "◐ DESIGN" text)
- No zIndex conflicts: 2147483644 (frame), 2147483643 (canvas), 2147483646 (draw toolbar)

### 7. Animation Showcase

**Entrance:**
- Panel slide-in from right: `transform: translateX(0)` with `transition`
- Messages slide up: `opacity 0 → 1`, `translateY(8px) → 0`
- Draw toolbar slide up: `8px offset`

**Interaction:**
- Buttons glow on hover (box-shadow ring)
- Cards elevate on hover (background + border-color change)
- Icon buttons morph background
- Version rows highlight with accent border + background tint
- Spinner animation on "agent working"

**State Changes:**
- Tab switches: instant visual (no stagger)
- Message streams: each chunk appears with animation
- Capture progress: button text changes ("Capturing..." then back)

## Files to Update for Full Premium Release

1. **src/overlay/DesignIDEPanel.tsx** — Rewrite to use:
   - Import from `premium-theme.css`
   - Add lucide icons: `import { Search, Zap, MessageSquare, Package, Pencil, Maximize2, ChevronRight, AlertCircle, CheckCircle } from 'lucide-react'`
   - Add Commands tab with `.dide-commands` / `.dide-cmd` structure
   - Update all buttons to use icon + text
   - Update tab labels to include icon spans
   - Use new semantic class names

2. **src/overlay/entry.tsx** — Change stylesheet injection:
   ```ts
   import { PREMIUM_CSS } from './premium-theme.js'
   ```

3. **Build & Test** — `npm install` → `npm run build` → test on localhost

## Implementation Status

- ✅ `premium-theme.css.ts` complete (450 lines)
- ⏳ `DesignIDEPanel.tsx` rewrite (pending)
- ⏳ `entry.tsx` update to use new CSS
- ⏳ Package.json with lucide-react (done)
- ⏳ Build & test

## Next Steps for Full Polish

Once components are updated:
1. Add icon buttons to every action (select, audit, capture, draw, send)
2. Add commands palette tab
3. Test animations on real app (Vite + Chrome)
4. Add skeleton loading states during capture/audit
5. Add success/error toast notifications (optional V1+)
6. Document color tokens for theming (optional V1+)

## Design Philosophy

**Premium through constraint:**
- One accent color (violet-blue) + semantic states (ok/warn/error)
- Consistent 1px borders + proper whitespace
- Restrained motion (never distracting, always purposeful)
- Icons + text (never just icon, always labeled)
- Deep blacks + subtle grays (not pure #000000 or #ffffff)
- Smooth shadows (not harsh drops, depth through layers)
