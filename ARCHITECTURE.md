# Design IDE - Architecture Document

## System Overview

Design IDE is a design system iteration tool composed of:

1. **Server** (Express + WebSocket) - runs on port 9999
2. **Evaluator Engine** (TypeScript) - audits DOM against design tokens
3. **Component Library Index** - curated sources (50+)
4. **React Overlay Panel** - UI for chat, audit, versioning, drawing
5. **Client Injector** - script that injects overlay into any localhost app

## Component Architecture

### 1. Server Layer (`cli.ts`)

```
Express Server (port 9999)
├── REST API
│   ├── GET /api/design-system       → Load config
│   ├── GET /inject                  → Inject overlay script
│   └── GET /__design-ide__/*        → Serve overlay assets
├── WebSocket Server (ws://localhost:9999)
│   ├── audit              → Receive page audit requests
│   ├── agent-message      → Forward to coding agent
│   ├── drawing-snapshot   → Store annotated screenshots
│   └── capture-ui-state   → Store UI versions
└── Session State (Map)
    ├── sessionId → { messages, snapshots }
    └── Persists across connections
```

**Responsibilities:**
- Serve overlay to localhost apps
- Manage WebSocket connections
- Forward agent messages to Claude Code / Hermes
- Store UI snapshots and drawings
- Load/serve design system configuration

### 2. Evaluator Engine (`designSystemEvaluator.ts`)

```
DesignSystemEvaluator
├── auditElement(element, selector)
│   ├── checkColors()
│   ├── checkSpacing()
│   ├── checkRadius()
│   ├── checkTypography()
│   ├── checkMotion()
│   └── checkShadows()
├── suggestComponents(element, violations)
│   └── Maps element to libraries via getComponentLibraryByNeed()
└── evaluateViewport()
    ├── Run auditElement on all visible elements
    ├── Aggregate violations
    ├── Calculate health score (0-100)
    ├── Analyze color palette
    └── Return DesignSystemEvaluationResult
```

**Input:** `DesignSystemConfig` (tokens + rules)

**Output:** `DesignSystemEvaluationResult`
```typescript
{
  health: number              // 0-100 score
  tokenCoverage: number       // % of properties using tokens
  violations: Violation[]     // Sorted by severity
  insights: string[]          // Human-readable findings
  recommendations: Suggestion[] // Components to use
  palette: { primary, semantic, missing }
}
```

**Violation Severity:**
- `error` - breaks design system rules (e.g., hardcoded colors)
- `warning` - suboptimal but not a failure (e.g., arbitrary spacing)
- `info` - suggestion for improvement (e.g., overly large radius)

### 3. Component Library Index (`componentLibrary.ts`)

```
COMPONENT_LIBRARY_INDEX
├── radix-ui
├── shadcn-ui
├── base-ui
├── blocks-so
├── crafter
├── ... (40+ total)
└── Each entry contains:
    ├── name, url, npm
    ├── bestFor: string[]     // ["animated", "dashboard", "form"]
    ├── categories: string[]
    ├── framework: string
    ├── license: string
    └── designSystemFit: "high" | "medium" | "low"

Search Functions:
├── getComponentLibraryByNeed(need: string)
│   └── Returns matching libraries sorted by fit
└── getComponentsByCategory(category: string)
    └── Returns all libraries in category
```

**Design System Fit Score:**
- `high` - fully token-compatible (shadcn, Radix, Cult, Chanh Dai)
- `medium` - mostly tokenizable (Blocks, Origin, Skiper)
- `low` - custom or library-specific (Magic UI, Shaders, Framer Motion)

### 4. React Overlay Panel (`DesignIDEPanel.tsx`)

```
DesignIDEPanel (React Component)
├── Tab: "💬 Chat"
│   ├── Message history (scrollable)
│   ├── Input field (send on Enter)
│   └── WebSocket → agent-message
├── Tab: "📊 Audit"
│   ├── "Run Audit" button
│   ├── Health score display (large)
│   ├── Token coverage %
│   └── Violations list (top 5)
├── Tab: "📦 Versions"
│   ├── "Capture State" button
│   └── Snapshot list (clickable, compare)
└── Tab: "✏️ Draw"
    ├── "Start Drawing" button
    ├── Canvas overlay (when active)
    └── "Stop Drawing" → send to agent
```

**State Management:**
```typescript
const [tab, setTab] = useState<'chat' | 'audit' | 'versions' | 'draw'>()
const [messages, setMessages] = useState<AgentMessage[]>()
const [audit, setAudit] = useState<DesignSystemEvaluationResult>()
const [snapshots, setSnapshots] = useState<UIStateSnapshot[]>()
const [isDrawing, setIsDrawing] = useState<boolean>()
const wsRef = useRef<WebSocket>()  // Persistent connection
```

**WebSocket Event Loop:**
```
User action → Component handler → ws.send() 
  ↓
Server receives → processes → ws.broadcast()
  ↓
Component receives (onmessage) → setState() → re-render
```

### 5. Type System (`types.ts`)

**Core Types:**
```typescript
TokenDefinition
├── name: string         // "color.primary"
├── value: string        // "#0066ff"
├── category: "color" | "space" | "radius" | ...
├── tier: "primitive" | "semantic" | "component"
└── description?: string

DesignSystemConfig
├── name, version
├── tokens: Record<name, TokenDefinition>
├── presets: Record<name, Record<string, string>>
└── enforceRules: { banColors, banSpacing, ... }

UIElementAudit
├── selector: string
├── tag: string
├── computedStyles: Record<string, string>
├── appliedTokens: string[]
├── violations: AuditViolation[]
├── score: 0-100
└── suggestions: ComponentSuggestion[]

UIStateSnapshot
├── id, timestamp, name
├── url, screenshot (base64), dom (HTML)
├── computedStyles, auditResults
└── tags: string[]

DrawingSnapshot
├── id, timestamp
├── baseScreenshot: string (base64)
├── annotations: DrawingAnnotation[]
```

## Data Flow Diagrams

### Audit Flow
```
User clicks "Run Audit"
    ↓
Panel calls evaluator.evaluateViewport()
    ↓
Evaluator scans all elements on page
    ├─ Extract computed styles
    ├─ Match against token definitions
    ├─ Generate violations
    └─ Suggest components
    ↓
Return DesignSystemEvaluationResult
    ↓
Panel displays: health score, coverage %, violations list
    ↓
User clicks violation → Jump to component library suggestion
```

### Agent Message Flow
```
User types message in Chat tab
    ↓
Panel sends WebSocket message:
  { type: 'agent-message', content: '...' }
    ↓
Server forwards to connected coding agent
  (Claude Code → RPC, Hermes → REST, Cursor → MCP)
    ↓
Agent receives full context:
  ├─ Message text
  ├─ Current page audit results
  ├─ Selected element info
  ├─ Design system violations
  ├─ Component suggestions
  └─ Screenshot (if drawing sent)
    ↓
Agent responds with code/design changes
    ↓
Server broadcasts: { type: 'agent-response', content: '...' }
    ↓
Panel displays response in Chat, user implements
```

### Drawing + Annotation Flow
```
User clicks "Start Drawing"
    ↓
Canvas overlay appears (position: fixed, z-index: 9999)
    ↓
User draws with mouse (canvas2D context)
    ↓
User clicks "Stop Drawing"
    ↓
Canvas → PNG (canvas.toDataURL)
    ↓
Send WebSocket: { type: 'drawing-snapshot', drawing: 'data:...' }
    ↓
Server stores: { id, timestamp, baseScreenshot, annotations }
    ↓
Optional: Send to agent with context
    ↓
Agent sees screenshot, suggests fixes
```

### Version Comparison Flow
```
User clicks "Capture State"
    ↓
Evaluator collects:
  ├─ HTML snapshot
  ├─ Computed styles (all elements)
  ├─ Screenshot (headless browser or canvas)
  ├─ Current audit results
  └─ Metadata (URL, tags, timestamp)
    ↓
Store in snapshots array with id
    ↓
User makes design changes
    ↓
Capture State again (v2)
    ↓
User clicks between snapshot[0] and snapshot[1]
    ↓
Compare side-by-side:
  ├─ Screenshots
  ├─ Violations deltas
  └─ Health score change
```

## Interaction Patterns

### The Audit → Suggest → Implement Loop
```
1. Run Audit → See violations
2. Click violation → See suggested component libraries
3. Click "View Component" → Jump to library URL
4. Copy component code
5. Go to Chat tab → "I copied the Button from shadcn. Set it up in my app"
6. Agent implements, suggests token mapping
7. Capture new state
8. Compare health score before/after
```

### The Annotate → Refine Loop
```
1. Go to Draw tab → Start Drawing
2. Highlight problem areas on the page
3. Stop Drawing → Snapshot taken
4. Go to Chat tab
5. "Here's what I marked (see attachment). Can you fix these?"
6. Agent sees screenshot + violations + suggestions
7. Agent implements changes
8. You verify in the page
```

### The Multi-Iteration Loop
```
1. Design decision v1 → Capture State
2. Try alternative → Capture State
3. Review both versions → Click between them
4. Send winning version to agent: "Go with version 2, but with these tweaks"
5. Agent refines → Test
6. Capture State (final)
7. Deploy
```

## Technology Stack

**Backend:**
- Node.js 18+
- Express.js - HTTP server
- ws - WebSocket library
- TypeScript - type safety

**Frontend/Client:**
- React 18+ - UI components
- Canvas API - drawing
- Fetch API - HTTP client
- WebSocket API - real-time communication

**Design System:**
- CSS Custom Properties (`var(--s-*)`)
- Tailwind v4 `@theme` support
- W3C JSON Token Format (optional)

## Security Considerations

1. **Port Binding** - Default localhost:9999 (not exposed by default)
2. **CORS** - WebSocket same-origin (localhost only)
3. **No Auth** - Trust local development environment
4. **Screenshot Data** - Stays in-memory or localStorage only
5. **Agent Integration** - Authenticate via existing Claude Code / Hermes auth

## Extensibility Points

### 1. Add Custom Design System
```typescript
injectOverlay({
  designSystem: myCustomConfig
})
```

### 2. Add Component Library
```typescript
COMPONENT_LIBRARY_INDEX['my-library'] = {
  name: 'My Components',
  url: 'https://...',
  bestFor: ['custom'],
  categories: ['blocks'],
  // ...
}
```

### 3. Custom Evaluator Rules
```typescript
class CustomEvaluator extends DesignSystemEvaluator {
  checkBrandConsistency(element) {
    // Custom audit logic
  }
}
```

### 4. Agent Integration
```typescript
injectOverlay({
  onAgentMessage: async (msg, context) => {
    // Send to Claude Code, Hermes, Cursor, etc.
    const response = await yourAgent.send(msg, context);
    return response;
  }
})
```

## Performance Considerations

1. **DOM Auditing** - Only runs on-demand (button click)
2. **Snapshot Storage** - Keep in memory or IndexedDB (limit to last 10)
3. **WebSocket Throttling** - Debounce rapid audit requests
4. **Component Library Index** - Pre-computed at build time
5. **Canvas Drawing** - RequestAnimationFrame for smooth interaction

## Testing Strategy

- **Unit tests** - DesignSystemEvaluator, color matching, token parsing
- **Integration tests** - WebSocket communication, audit → suggestion flow
- **E2E tests** - Full user workflows (audit → chat → implement)
- **Visual tests** - Panel rendering at different breakpoints
- **Design system tests** - Verify audit against real DESIGN.md files

## Future Enhancements

1. **Figma Plugin** - Two-way sync with Figma tokens
2. **Style Dictionary Integration** - Auto-load tokens from build
3. **CI/CD Integration** - Design audit in PR checks
4. **Hotswap Config** - Change design system without restart
5. **Export Audit Report** - PDF/HTML design health report
6. **Theme Switching** - Light/dark mode toggle on the fly
7. **Component Usage Audit** - Track which libraries are actually used
8. **AI Art Direction** - Agent suggests design direction (color, motion, spacing)

---

**Design IDE Architecture** — Modular, extensible, agent-aware design tooling.
