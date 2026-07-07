# Design IDE — Full-Featured Design System Overlay

Interactive design system iteration tool with live element auditing, Claude Code integration, drawing annotations, and 16 curated component library sources.

## Features

### 🎨 Full-Frame Overlay Architecture
- 1px clean frame edge around entire viewport
- Floating toolbar with icon controls
- Command palette for quick actions
- Smooth animations and transitions

### 🛠️ Toolbar-Based Interface
**6 Active Tools:**
- 🎯 **Pick** — Select elements for instant auditing
- 📋 **Search** — Browse 16 component libraries
- 🖌️ **Draw** — Full-screen annotation canvas
- 📸 **Capture** — Save version snapshots
- ✓ **Audit** — Run element health check
- 💬 **Chat** — Send prompts to Claude Code

**Center Writing Box:**
- Type notes or prompts
- Send directly to Claude Code agent
- Character counter

**Artifacts Display:**
- Shows captured items (audits, drawings, versions)
- Display names and timestamps
- Remove button for each artifact

### 📚 Component Library (16 Curated Sources)
From X bookmarks, integrated browsing:
- Radix UI, shadcn/ui, Base UI (primitives)
- **Skiper UI** — Animated components
- **Evil Charts** — Dashboard charts
- **Cult UI** — AI product blocks
- **Chanh Dai** — Pixel-perfect craft
- **React Bits** — Text effects, particles
- **Sonner** — Toast notifications
- **NumberFlow** — Animated numbers
- **input-otp** — OTP field patterns
- **Leva** — Inspector panels
- **cmdk** — Command palette
- **Virtuoso** — Virtual scrolling
- **dnd kit** — Drag-and-drop
- **Motion Primitives** — Editable motion
- **Blocks.so** — Page blocks

### 🎨 Drawing Canvas
- **Two modes:** Freehand draw + Element selection
- **Color picker** with live preview
- **Size slider** (1-10px brush)
- **Controls:** Undo, clear, toggle visibility, export as PNG
- **Element detection** — Shows hovered element tag and class
- Full-screen overlay with toolbar controls

### ✓ Element Auditing (No Sigil Required)
Fast, practical feedback:
- 🔴 **Hardcoded colors** — Suggests CSS variables
- 🟡 **Arbitrary spacing** — Suggests spacing ladder
- 🔴 **Viewport fonts** — Bans vw/vh units
- 🟡 **Low contrast** — WCAG AA/AAA checks
- 🟡 **Animation issues** — `transition: all` detection
- 🟡 **Color palette** — Warns about pure black/white
- ✓ **Component suggestions** — Per-element library recommendations

### 🎨 Cream Theme
- Warm off-white palette (#f8f6f3)
- Soft pill-shaped buttons (24px radius)
- Warm gray borders and text
- Rust/brown accent color
- Smooth animations (100/160/240ms)
- Reduced motion support

## Installation

### As NPM Package
```bash
npm install @kevinliu/design-ide
```

### CLI Mode
```bash
npx design-ide --port 9876
# or with auto-approval flag:
npx design-ide --dangerously-skip-permissions
```

### Vite Plugin
```typescript
import { designIDE } from '@kevinliu/design-ide/vite'

export default defineConfig({
  plugins: [react(), designIDE({ port: 9876 })]
})
```

### Standalone Script (Any HTML)
```html
<script src="http://localhost:9876/overlay.js" defer></script>
```

## Quick Start

```bash
# 1. Build
npm run build

# 2. Start daemon
npm run dev -- --port 9876

# 3. Add to your page
<script src="http://localhost:9876/overlay.js" defer></script>

# 4. Open in browser and start using!
```

## Architecture

### Components

#### `IntegratedPanel` (Main)
Wires together all sub-components, manages:
- Tool activation state
- Element selection and auditing
- Artifact lifecycle
- Chat messages

#### `FrameOverlay`
- 1px viewport border
- Floating toolbar frame
- Command palette modal
- Settings panel

#### `ToolbarPanel`
- Bottom-center fixed toolbar
- Icon buttons for each tool
- Center writing box
- Artifact display
- Component library popover

#### `DrawingCanvas`
- Full-screen annotation overlay
- Freehand draw + select modes
- Color picker and size control
- Export functionality
- Element hover detection

#### `DesignSystemEvaluatorLite`
- Lightweight auditor (works standalone)
- No Sigil tokens required
- Fast feedback (<100ms per element)
- Contrast checking (WCAG)
- Component-specific suggestions

### Server Architecture

**Daemon** (Hono HTTP server):
- WebSocket hub for real-time communication
- File serving (versions, drawings)
- Health endpoint with status
- Claude Code adapter integration

**Client** (Browser overlay):
- OverlayClient for WebSocket communication
- React components with Cream theme
- Canvas drawing with selection
- Element auditing on demand

## Usage Examples

### Programmatic Auditing
```typescript
import { DesignSystemEvaluatorLite } from '@kevinliu/design-ide'

const evaluator = new DesignSystemEvaluatorLite()
const element = document.querySelector('button')
const audit = evaluator.auditElement(element, 'button')

console.log(`Health: ${audit.score}/100`)
console.log(`Issues: ${audit.issues.length}`)
console.log(`Suggestions:`, audit.suggestions)
```

### With Optional Sigil Tokens
```typescript
import { DesignSystemEvaluatorLite } from '@kevinliu/design-ide'
import { SIGIL_TOKENS } from '@kevinliu/design-ide/sigil'

const evaluator = new DesignSystemEvaluatorLite(SIGIL_TOKENS)
// Now evaluator has enhanced token validation if desired
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `⌘K` or `⌘/` | Search components / command palette |
| `⌘P` | Pick element (crosshair mode) |
| `⌘D` | Draw / annotation canvas |
| `⌘A` | Audit selected element |
| `⌘V` | Capture version |
| `ESC` | Close panels |

## Files Structure

```
src/
├── overlay/
│   ├── IntegratedPanel.tsx       Main component (wires everything)
│   ├── FrameOverlay.tsx          Frame edge + floating toolbar
│   ├── ToolbarPanel.tsx          Toolbar + writing box + artifacts
│   ├── DrawingCanvas.tsx         Full-screen annotation canvas
│   ├── entry.tsx                 Bootstrap entry point
│   ├── client.ts                 WebSocket client
│   ├── cream-theme.css.ts        Styling (warm palette)
│   └── [other UI components]
├── designSystemEvaluator-lite.ts Fast auditor (no Sigil)
├── sigil-tokens.ts               Token definitions (optional)
├── daemon.ts                     Hono WebSocket server
├── claudeCodeAdapter.ts          Claude Code streaming
├── vite-plugin.ts                Vite integration
└── [other files]
```

## What's NOT Required

- ❌ Sigil tokens — works standalone
- ❌ Full design system — practical audits without enforcement
- ❌ Complex setup — load one script
- ❌ Backend API — daemon serves everything

## Design Decisions

1. **Toolbar over sidebar** — Optimizes space, keeps app visible
2. **Lite evaluator** — Fast feedback without token dependency
3. **Drawing canvas** — First-class annotation support
4. **Artifact display** — Clear provenance and management
5. **16 component sources** — Curated from X bookmarks
6. **Cream theme** — Warm, accessible, beautiful
7. **No Sigil required** — Works immediately, enhanceable later

## Testing

Test page included at `/tmp/design-ide-test.html` with:
- Sample buttons and forms
- Test components for auditing
- Feature showcase
- Instructions for each tool

## Next Steps

### Immediate
- ✅ Live testing with test page
- ✅ Element picking and auditing
- ✅ Drawing canvas functionality
- ✅ Component library browsing

### Short Term
- Keyboard shortcuts (⌘P, ⌘K, etc.)
- Claude Code agent response streaming
- Version comparison (side-by-side)
- Audit report export (JSON/Markdown)

### Medium Term
- Settings panel (theme, behavior)
- Advanced drawing tools (eraser, shapes)
- Token browser (visual exploration)
- Design token sync with DESIGN.md

## Development

```bash
# Install
npm install

# Build
npm run build

# Type check
npm run type-check

# Run daemon
npm run dev -- --port 9876

# Build overlay only
npm run build:overlay
```

## Technology Stack

- **React** — UI components
- **TypeScript** — Type safety
- **Hono** — HTTP server
- **WebSocket** — Real-time communication
- **Vite** — Build tool
- **Lucide React** — Icons
- **html-to-image** — Screenshot capture
- **esbuild** — Overlay bundling

## License

MIT

## Links

- [Kevin's Design Wiki](https://github.com/kevinliu/kevin-wiki)
- [Component Library Sources](https://github.com/kevinliu/kevin-wiki/wiki/component-library-sources)
- [Design System](https://github.com/kevinliu/kevin-wiki/wiki/design-system)
- [Sigil Token Architecture](https://github.com/kevinliu/kevin-wiki/wiki/sigil-token-architecture)

---

**Design IDE — Iterate with confidence.** 🎨
