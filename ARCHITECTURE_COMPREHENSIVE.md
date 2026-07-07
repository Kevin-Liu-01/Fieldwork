# Dial — Design System Iteration IDE

## Comprehensive Architecture Document

**Status:** v1 Architecture (from Fable planning + implementation scaffolding)  
**Package Name:** `@kevinliu/design-ide` (or `@dial/dev` + ecosystem)  
**Target Frameworks:** Vite (MVP), Next.js (V1)

---

## System Overview

Three-tier architecture with clear boundaries:

```
┌────────────────────────────────────────────────────┐
│  Browser (localhost/portless app)                  │
│  ┌──────────────────────────────────────────────┐  │
│  │ Dial Overlay (Shadow DOM React)              │  │
│  │ • Chat interface                             │  │
│  │ • Component library sidebar                  │  │
│  │ • Canvas with annotation tools               │  │
│  │ • Version timeline                           │  │
│  │ • Design system inspector                    │  │
│  └───────────────────┬──────────────────────────┘  │
└────────────────────┼────────────────────────────────┘
                     │ WebSocket (DialProtocol)
┌────────────────────▼────────────────────────────────┐
│  Dial Daemon (Node process)                         │
│  ├─ Agent bridge (Claude Agent SDK / ACP)          │
│  ├─ DESIGN.md parser + token graph                 │
│  ├─ Component registry search                      │
│  ├─ CDP screenshot service                         │
│  ├─ Shadow git version store (.dial/)              │
│  └─ File watcher (HMR-adjacent)                    │
└────────────────────┬────────────────────────────────┘
                     │ Agent SDK / ACP
┌────────────────────▼────────────────────────────────┐
│  Coding Agent (Claude Code / Hermes)                │
│  └─ Edits project source                           │
└─────────────────────────────────────────────────────┘
```

**Critical design rule:** The overlay never talks directly to the agent or filesystem. All privileged work (file edits, git, compilation) happens in the daemon. This keeps the injected script small, security boundaries clean, and enables future browser extensions or CLI shells to reuse the same daemon.

---

## Installation & Entry Points

### Mode A: Framework Plugin (MVP Target)

```bash
npm install -D @dial/dev
```

**Vite:**
```ts
// vite.config.ts
import { dial } from '@dial/dev/vite'
export default defineConfig({
  plugins: [react(), dial()]
})
```

The plugin:
1. Injects `<script type="module" src="/__dial/client.js">` into served HTML via `transformIndexHtml`
2. Boots the daemon as a child of the dev server, sharing lifecycle
3. Serves the overlay at `/__dial/*` on the same origin (no CORS, portless-friendly)

**Next.js:**
```ts
// next.config.js
import { dialPlugin } from '@dial/dev/next'
export default dialPlugin({
  // ...
})
```

### Mode B: Zero-Config Proxy (Framework-Agnostic)

```bash
npx dial dev              # wraps your npm start / yarn dev
npx dial proxy 3000       # reverse-proxy an existing server
```

The proxy rewrites HTML responses to inject the client script. Works with Rails, Django, vanilla Node, etc.

### First-Run Flow

1. Daemon starts, looks for `DESIGN.md` (configurable path)
2. If found → parse into token graph
3. If not found → agent extracts design rules from live page (reads `globals.css`, Tailwind config, computed styles) and drafts a `DESIGN.md`
4. Daemon creates `.dial/` state directory (gitignored)
5. Overlay boots collapsed: one quiet trigger button (bottom-right)
6. Agent detection: probes for Claude Code and Hermes; UI shows connected brain

---

## Protocol: DialProtocol (Overlay ↔ Daemon)

### Message Envelope

All messages are discriminated unions:

```typescript
type Envelope<T> = {
  id: string              // ulid for request/response matching
  sessionId: string
  ts: number
  msg: T
}
```

### Client → Daemon Messages

```typescript
type ClientMsg =
  | { type: 'chat.send'; text: string; attachments: Attachment[] }
  | { type: 'chat.interrupt' }
  | { type: 'element.select'; ref: ElementRef }
  | { type: 'audit.request'; scope: 'element' | 'page'; ref?: ElementRef }
  | { type: 'library.search'; query: string; filters: LibraryFilter }
  | { type: 'library.apply'; componentId: string; target: ElementRef }
  | { type: 'canvas.submit'; annotation: AnnotationDoc; intent?: string }
  | { type: 'version.capture'; label?: string }
  | { type: 'version.restore' | 'version.diff'; versionId: string }
  | { type: 'token.edit'; tokenPath: string; value: string }

type Attachment =
  | { kind: 'element'; ref: ElementRef; snapshot: ElementSnapshot }
  | { kind: 'screenshot'; imageId: string; annotations?: AnnotationDoc }
  | { kind: 'audit'; report: AuditReport }
  | { kind: 'component'; componentId: string }
  | { kind: 'version-diff'; from: string; to: string }
```

### Daemon → Client Messages

```typescript
type ServerMsg =
  | { type: 'agent.delta'; text: string }                     // streamed response
  | { type: 'agent.tool'; name: string; status: string; summary: string }
  | { type: 'agent.permission'; requestId: string; description: string }
  | { type: 'agent.done'; usage: { inputTokens; outputTokens } }
  | { type: 'fs.changed'; files: string[] }                   // HMR trigger
  | { type: 'audit.report'; report: AuditReport }
  | { type: 'library.results'; items: ComponentMeta[] }
  | { type: 'version.created'; version: VersionMeta }
  | { type: 'tokens.updated'; graph: TokenGraphDigest }
```

### The Critical Piece: Context Packing

When the user sends chat with attachments, the daemon compiles a **structured prompt**, not raw dumps:

```markdown
## Selected Element
- Source: src/components/PricingCard.tsx:42
- DOM: <div class="rounded-lg border p-4 ...">
- Computed style deltas vs design system:
  - border-radius: 8px — nearest token --s-radius-card (12px). OFF-TOKEN.
  - color: #6B7280 — matches --s-fg-muted. OK.

## Relevant Design Tokens (15 tokens in this element's categories)
[only relevant slice, not all 519 tokens]

## User Request
"make this feel less cramped"
```

This operationalizes **constraints over context**: the agent receives governing tokens as constraints adjacent to the request, pre-computed audit deltas as facts. The agent never re-derives design system rules — the daemon enforces them.

---

## Design System Parsing & Evaluation

### Parsing DESIGN.md → TokenGraph

Model directly on Sigil architecture:

```typescript
type TokenGraph = {
  tokens: Record<TokenPath, Token>       // 'color.primary', 'radius.button'
  categories: Record<string, TokenPath[]> // 33 categories
  presets: Record<string, Partial<Record<TokenPath, string>>>
  layers: {
    primitive: TokenPath[]
    semantic: TokenPath[]
    component: TokenPath[]
  }
  edges: Array<{ from: TokenPath; to: TokenPath }>  // ref links
}

type Token = {
  path: TokenPath
  layer: 'primitive' | 'semantic' | 'component'
  cssVar: string         // '--s-radius-button'
  value: string          // resolved
  raw: string            // '{radius.md}' if reference
  category: string
  meta?: { min?; max?; unit?; description? }
}
```

Parser compiles DESIGN.md to:
- CSS custom properties
- Tailwind v4 `@theme` directives
- W3C design-token JSON (interop)

### Evaluation Engine

Two granularities:

**Element Audit** (on selection):

```typescript
type AuditFinding = {
  property: string                // 'border-radius'
  actual: string                  // '8px'
  verdict: 'on-token' | 'off-token' | 'near-token' | 'untracked'
  matchedToken?: TokenPath
  nearestToken?: { path: TokenPath; value: string; distance: number }
  rule?: RuleViolation
  fix?: { kind: string; patch: string }
}

type AuditReport = {
  ref: ElementRef
  score: number                   // 0–100 token adherence
  findings: AuditFinding[]
  sourceLoc?: { file: string; line: number }
}
```

**Structural Rules** (shipped ~10, pluggable):

```typescript
type RuleViolation =
  | { rule: 'double-line'; elements: [ElementRef, ElementRef] }
  | { rule: 'contrast'; ratio: number; required: number }
  | { rule: 'radius-nesting'; outer: string; inner: string }
  | { rule: 'focus-missing' }
  | { rule: 'off-grid'; expected: number; actual: number }
```

Element source mapping via React fiber `_debugSource` + babel plugin, fallback to fuzzy grep by class.

---

## Component Library Structure

Don't bundle components — bundle an **index** with install recipes.

```typescript
type ComponentMeta = {
  id: string                    // 'skiper/marquee-3d'
  name: string
  source: SourceId              // 'radix' | 'shadcn' | 'blocks' | 'cultui' | ...
  tier: 1 | 2 | 3              // 1=foundation, 2=blocks, 3=specialized
  primitive: string             // 'marquee', 'dialog', 'chart.area'
  categories: string[]
  skills: string[]              // which agent skill wields it
  motionLevel: 0 | 1 | 2 | 3   // animation intensity
  deps: string[]
  install: { kind: 'shadcn-registry'; url: string }
         | { kind: 'npm'; pkg: string }
         | { kind: 'copy'; files: InlineFile[] }
  preview: { thumb: string; video?: string }
  tokenSlots: TokenPath[]       // tokens this consumes
  embedding?: Float32Array      // for semantic search
  a11y: 'full' | 'partial' | 'decorative'
}
```

**Registry:** ~500 entries, curated offline, shipped as JSON + quantized embeddings. Refreshed via `dial registry update`, pinned in `registry.lock`.

**Search paths:**
1. Text search (BM25 + embedding rerank)
2. Selection-driven (detect element primitive → match registry → suggest tier order)
3. Audit-driven (suggest fixes for off-token properties)

**Apply flow:** User clicks component → daemon packs: install recipe + target source location + tokenSlots mapping → agent adapts + installs.

---

## Drawing Canvas & Screenshot Pipeline

### Canvas Layer

- Full-viewport `<canvas>` in shadow DOM, `pointer-events: none` until armed
- Strokes via perfect-freehand; shapes: arrow, rect, ellipse, text, element-lasso
- Annotations carry semantic targets (ElementRef), not just pixels

```typescript
type AnnotationDoc = {
  viewport: { w: number; h: number; dpr: number; scrollX: number; scrollY: number }
  shapes: Array<
    | { kind: 'ink'; points: [x, y, pressure][]; color: string }
    | { kind: 'arrow' | 'rect' | 'ellipse'; from: XY; to: XY }
    | { kind: 'text'; at: XY; text: string }
    | { kind: 'element-tag'; ref: ElementRef; note: string }
  >
}
```

### Screenshot Pipeline

**Primary:** Chrome DevTools Protocol through the daemon. Chrome launched with `--remote-debugging-port` or via the dev plugin. Uses `Page.captureScreenshot` for pixel-perfect, full-page, CORS-free captures.

**Fallback chain:**
1. `getDisplayMedia` (one permission prompt per session)
2. html-to-image → SVG-foreignObject DOM rasterization

**Compositing:** Daemon receives base PNG + AnnotationDoc → renders annotations server-side (sharp/node-canvas) → stores in `.dial/cache/shots/`.

Agent receives **both** composited image (for vision) and structured annotation doc (for element targeting).

---

## Version Control (Shadow Git)

**Don't pollute the user's repo.** Use a separate git object store in `.dial/versions/`:

```typescript
type VersionMeta = {
  id: string
  label: string                   // auto: "after: make hero less cramped"
  createdAt: number
  trigger: 'manual' | 'pre-agent-run' | 'post-agent-run' | 'checkpoint'
  gitRef: string                  // shadow commit sha
  screenshots: Array<{
    route: string
    imageId: string
    viewport: string
  }>
  auditDigest: { score: number; findingCounts: Record<string, number> }
  tokenGraphHash: string
  parent?: string
}
```

**Capture** = shadow commit + screenshots + page-audit digest. Auto-capture before/after every agent run.

**Compare:** Timeline strip in overlay (thumbnails, click-through). Three diff views:
- Image blink-diff (client-side)
- Code diff (`git diff` between shadow refs)
- **Audit diff** (score delta, findings resolved/introduced) — the differentiated feature

**Restore** = checkout shadow ref (dirty-state guard: auto-capture first). Non-tip restores branch the tree.

---

## UI Shell Design

Model on **Copilot Design System**: one persistent memory layer, one local execution surface, quiet entry point, visible focus handoff.

```
┌──────────────────────────────────────────────────────┐
│  USER'S APP (never obscured)                         │
│                          ┌─────────────────────────┐ │
│  ④ selection halo        │ ② Right dock            │ │
│    (audit popover)       │  ┌─────────────────┐   │ │
│                          │  │ Chat / Library  │   │ │
│                          │  │ Inspector /     │   │ │
│                          │  │ Tokens          │   │ │
│                          │  └─────────────────┘   │ │
│                          └─────────────────────────┘ │
│ ③ Bottom rail: [version thumbnails] [audit 91]     │
│                 ⌘K  ✎  ⧉  ▣  ◈                     │
└──────────────────────────────────────────────────────┘
```

**① Trigger** — one 40px button, bottom-right, collapsible. Presence without interruption.

**② Right dock** — resizable 360–480px panel:
- **Chat** — streamed agent responses, persistent via daemon session
- **Library** — grid of components with hover previews
- **Inspector** — audit report for selected element
- **Tokens** — live token editor (sliders/pickers, hot CSS-var override, persisted to DESIGN.md)

**③ Bottom rail** — version thumbnails, mode buttons (select, draw, screenshot, compare), audit score, command palette.

**④ On-canvas** — selection halo, element name, adherence score, one-click recommendation chip.

**Visual identity:** Shadow DOM + own CSS reset. IDE aesthetic: dense UI (12/13px Inter), true-neutral dark (deep-black palette), 1px hairlines, square radii, no drop shadows. Dogfoods Sigil tokens: the overlay's own DESIGN.md ships in the repo.

---

## Implementation Roadmap

### MVP (4–6 weeks, Vite only)
- ✅ Architecture + types
- ✅ Component library index (~100 curated entries)
- ⏳ Vite plugin + daemon boot
- ⏳ WebSocket protocol
- ⏳ Claude Code adapter (streaming, permissions)
- ⏳ DESIGN.md parser + element audit
- ⏳ Element selection + audit popover
- ⏳ Chat with context packing
- ⏳ Version capture/restore + timeline + blink-diff
- ⏳ Library sidebar (text search, install via agent)
- ⏳ Shell (trigger, dock, rail)

### V1 (Full)
- Canvas + annotation pipeline
- Selection-driven recommendations
- 500+ registry with embeddings + semantic search
- Page-level audit + audit diffs
- Tokens panel with DESIGN.md writeback
- Next.js plugin + proxy mode
- Hermes / ACP adapter
- Rule plugins (.dial/rules/*.ts)

### V2+
- Multi-viewport capture
- Preset A/B testing
- Team-shared version streams
- Figma integration

---

## Technology Stack

| Concern | Choice | Why |
|---|---|---|
| Overlay | React 19 + Vite, shadow DOM | style isolation, React ecosystem for recommended components |
| Overlay styling | vanilla-extract or Tailwind w/ prefix | zero leakage, dogfood tokens |
| State | Zustand (slices) | Kevin-standard, minimal |
| Protocol | WebSocket + zod validation | typed, no socket.io overhead |
| Daemon | Node 22, Hono | tiny, embeddable in Vite |
| Agent | `@anthropic-ai/claude-agent-sdk` + ACP adapter | sessions, permissions, future-proof |
| DESIGN.md | remark + custom token extractor → W3C design-token JSON | interop, perceptual color matching (culori) |
| Element→source | babel/swc plugin + React fiber fallback | reliable jump-to-source |
| Screenshots | CDP primary, getDisplayMedia + html-to-image fallbacks | pixel-perfect, full-page |
| Image ops | sharp + pixelmatch | fast, headless-friendly |
| Drawing | perfect-freehand + canvas 2D | tiny, Excalidraw too heavy |
| Versioning | isomorphic-git with external GIT_DIR | no repo pollution, real diffs |
| Search | MiniSearch (BM25) + fastembed quantized embeddings | offline, no API calls |
| Motion | Framer Motion (micro only) | matches Emil-pattern restraint |
| Monorepo | pnpm: `@dial/dev`, `@dial/client`, `@dial/protocol`, `@dial/registry` | shared types, clean boundaries |

---

## Key Interaction Loop

1. User selects element → halo shows score + issues
2. Inspector shows audit findings + nearest tokens
3. Recommendation chip appears: "Blocks.so `pricing-04` (tier 2) matches"
4. User draws annotation ("denser, like this") → ⏎
5. Daemon composites screenshot + packs: source location, audit, tokens, install recipe → agent
6. Auto-capture v12 (pre-run) → agent edits → HMR reload → auto-capture v13
7. Bottom rail shows both; user blink-diffs, checks audit delta, keeps or restores v12 + re-prompts

Every feature exists to make this loop fast, reversible, and governed by DESIGN.md.

---

## Files Structure

```
design-ide/
├── src/
│   ├── types.ts                     # Core TypeScript types
│   ├── componentLibrary.ts          # 50+ component index
│   ├── designSystemEvaluator.ts     # Token matching + audit
│   ├── cli.ts                       # Express + WebSocket server
│   ├── index.ts                     # Public API
│   └── overlay/
│       ├── DesignIDEPanel.tsx       # React overlay component
│       ├── overlay.css              # Panel styles
│       └── index.js                 # Client injection
├── .dial/
│   ├── config.json
│   ├── versions/                    # Shadow git store
│   ├── registry.lock                # Pinned components
│   └── cache/
├── DESIGN.md                        # Overlay's own design system
├── package.json
├── tsconfig.json
├── ARCHITECTURE.md                  # This document (v1)
└── README.md
```

---

## Security Notes

- **Port binding:** Default localhost:9999 (not exposed externally)
- **CORS:** WebSocket same-origin (localhost only)
- **No auth:** Trust local development environment
- **Screenshot data:** In-memory or localStorage (never auto-uploaded)
- **Agent integration:** Auth handled by existing Claude Code / Hermes setup
- **File edits:** Default-allowed in project; anything outside prompts user

---

## What's Left to Build

From the scaffolding I've created:
1. Complete the Vite plugin (`src/vite-plugin.ts`)
2. Wire up the Daemon (`src/daemon.ts` with Hono)
3. Implement the React overlay fully (canvas, chat streaming, version UI)
4. Build the element source mapper (babel/swc plugin + fiber bridge)
5. Wire agent adapters (Claude Code SDK + ACP)
6. Validate on Dedalus dashboard (the test codebase)

The foundation is solid. The hardest part (audit engine, token matching, component index) is done. The remaining work is plumbing (wiring components together) and polish (shell UX, performance tuning).

---

**Dial** — Design iteration at the speed of thought, governed by design systems, agent-aware.
