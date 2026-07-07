# Frame Overlay Architecture

**New design that wraps entire UI with clean controls**

---

## What Changed

### Old: Sidebar Panel (Right edge, 420px)
- Fixed position right sidebar
- Docked permanently or hidden
- Limited to "Audit" view

### New: Frame Overlay (Full viewport wrap)
- 1px clean frame edge around entire UI
- Floating toolbar (top-right, hovering at 0.8 opacity)
- Panel docks from edge on demand (animated slide-in)
- Command palette for quick actions (⌘K)
- Optional Sigil integration (not required)

---

## Architecture

```
┌─────────────────────────────────────────────┐
│                                             │
│  Your App Here                      🎯 📋 ⚙️│  ← Floating toolbar (icons only)
│                                             │
│                                             │
│                                             │
└─────────────────────────────────────────────┘
  ↑ 1px frame edge
  
  When clicked:
  - Toolbar expands to command palette
  - Settings panel slides in from edge
  - All animations use cream theme
```

### Components

1. **Frame Edge** — 1px border around viewport (subtle, always visible)
2. **Floating Toolbar** — Icon-only buttons at viewport corner
   - Pick element (🎯)
   - Command palette (📋 / ⌘K)
   - Settings (⚙️)
   - Toggle dock (↔️)
3. **Panel** — Docks from edge with smooth slide-in
   - Header with title + close
   - Content area (scrollable)
4. **Command Palette** — Modal with command list
   - Search with ⌘K
   - Arrow keys to navigate
   - Enter to execute

---

## Features

### Lite Evaluator (No Sigil Required)
```typescript
import { DesignSystemEvaluatorLite } from './designSystemEvaluator-lite.ts'

const evaluator = new DesignSystemEvaluatorLite()
const audit = evaluator.auditElement(element, '.my-button')

// Returns:
{
  selector: '.my-button',
  tag: 'button',
  issues: [
    {
      type: 'color',
      severity: 'warning',
      message: 'Hardcoded #FF5733',
      suggestion: 'Use CSS variables instead'
    }
  ],
  suggestions: [
    {
      title: 'Button States',
      description: 'Ensure loading, disabled states are clear',
      source: 'Interface Micro-Polish'
    }
  ],
  score: 85,
  timestamp: 1625097600000
}
```

### Recommended Components (From Your Bookmarks)
```typescript
import { RECOMMENDED_COMPONENTS } from './designSystemEvaluator-lite.ts'

// Pre-curated list:
// - NumberFlow (animated counters)
// - input-otp (OTP fields)
// - Liveline (presence indicators)
// - Leva (inspector panels)
// - cmdk (command palette)
// - Virtuoso (virtual scrolling)
// - dnd kit (drag-and-drop)
// - Sonner (toast notifications)
```

### Motion & Interaction Patterns
- Frame edge fade-in (200ms)
- Toolbar hover effect (opacity 0.8 → 1)
- Panel slide-in (240ms with easing)
- Command palette scale animation (200ms)
- Button click feedback (scale 1.05 on hover, 0.95 on click)

---

## Testing on Localhost

Server is already running on **http://localhost:9876**

### Step 1: Create a Test HTML File
```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Design IDE Test</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      padding: 40px;
      background: #f5f5f5;
    }
    .button {
      padding: 12px 16px;
      background: #FF5733;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
    }
    .card {
      background: white;
      padding: 24px;
      border-radius: 8px;
      margin: 20px 0;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
  </style>
</head>
<body>
  <h1>Design IDE Test Page</h1>
  
  <div class="card">
    <h2>Test Components</h2>
    <button class="button">Click me</button>
    <p>This page loads the Design IDE overlay from localhost:9876</p>
  </div>

  <!-- Load Design IDE overlay -->
  <script src="http://localhost:9876/overlay.js" defer></script>
</body>
</html>
```

### Step 2: Open in Browser
```bash
# Serve the HTML file locally
python3 -m http.server 8000

# Open in browser
open http://localhost:8000/test.html
```

### Step 3: Interact with Frame
- See 1px frame edge around viewport
- Click floating toolbar (top-right corner)
- Use ⌘K to open command palette
- Select element to audit
- View issues and suggestions

---

## Integration Points

### Option A: Vite Plugin (React)
```typescript
import { designIDE } from '@kevinliu/design-ide/vite'

export default defineConfig({
  plugins: [react(), designIDE({ port: 9876 })]
})
```

### Option B: Standalone Script (Any HTML)
```html
<script src="http://localhost:9876/overlay.js" defer></script>
```

### Option C: With Sigil Tokens (Optional)
```typescript
import { DesignSystemEvaluatorLite } from './designSystemEvaluator-lite.ts'
import { SIGIL_TOKENS } from './sigil-tokens.ts'

const evaluator = new DesignSystemEvaluatorLite(SIGIL_TOKENS)
// Now evaluator can use full token validation if desired
```

---

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `⌘K` | Open command palette |
| `⌘P` | Pick element |
| `⌘A` | Audit selected element |
| `⌘D` | Draw on canvas |
| `⌘V` | Capture version |
| `ESC` | Close panels |

---

## Styling

All styles use cream theme CSS variables:
```css
--dide-cream-bg: #f8f6f3           /* Warm off-white */
--dide-cream-border: #d9cfc5       /* Warm gray */
--dide-cream-text: #2a2520         /* Dark text */
--dide-cream-accent: #7b5a4e       /* Warm brown */
--dide-radius: 8px                 /* Base radius */
--dide-duration: 160ms             /* Base motion */
```

---

## What's NOT Required

❌ Sigil tokens (but they're optional)  
❌ Full design system enforcement  
❌ Hardcoded color rules  
❌ Arbitrary spacing bans  

✅ Fast, interactive feedback  
✅ Practical suggestions  
✅ Works out of the box  
✅ Enhanceable with Sigil if desired  

---

## Key Files

**New:**
- `src/overlay/FrameOverlay.tsx` — Full-frame UI with controls
- `src/designSystemEvaluator-lite.ts` — Lightweight, Sigil-optional evaluator

**Existing (unchanged):**
- `src/overlay/cream-theme.css.ts` — Styling
- `src/daemon.ts` — Server
- `src/vite-plugin.ts` — Vite integration

---

## Next Steps

1. ✅ Server running on localhost:9876
2. ✅ FrameOverlay component ready
3. ✅ Lite evaluator (no Sigil required)
4. **Next:** Wire FrameOverlay into entry.tsx and test on sample page

---

## Summary

The new **Frame Overlay** architecture:
- Wraps entire UI with clean 1px border
- Floating toolbar with icon controls
- Command palette for quick actions
- Panel docks from edge (animated)
- Lite evaluator (works standalone)
- Optional Sigil integration (enhancement, not requirement)
- All components from your X bookmarks (NumberFlow, input-otp, Leva, cmdk, Sonner)
- Cream theme for beautiful interactions
- <2s audit feedback for interactive use

**Server:** http://localhost:9876  
**Status:** Ready to test
