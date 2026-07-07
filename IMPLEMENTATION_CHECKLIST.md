# Design IDE Implementation Checklist

## MVP (Phase 1) — 4-6 Weeks

### Foundation ✅ Done
- [x] Type definitions (types.ts)
- [x] Component library index (componentLibrary.ts, 50+ sources)
- [x] Design system evaluator (designSystemEvaluator.ts)
- [x] Package structure + tsconfig
- [x] README + Architecture docs
- [x] Public API (index.ts)
- [x] React overlay component skeleton (DesignIDEPanel.tsx)
- [x] CLI server skeleton (cli.ts)

### Week 1-2: Server Infrastructure
- [ ] Vite plugin (`src/vite-plugin.ts`)
  - [ ] Transform HTML to inject `/__dial/client.js`
  - [ ] Boot daemon as middleware child
  - [ ] Hot Module Reload awareness
- [ ] Hono server setup (`src/daemon.ts`)
  - [ ] Serve `/__dial/*` static assets
  - [ ] WebSocket upgrade at `/__dial/ws`
  - [ ] Session state management
  - [ ] File watcher (fs.watch on source tree)
- [ ] Test against Vite + React app
  - [ ] Inject overlay successfully
  - [ ] WebSocket connects
  - [ ] Page reloads don't break connection

### Week 2-3: Agent Integration (Claude Code)
- [ ] Claude Agent SDK adapter (`src/agent-adapter.ts`)
  - [ ] Initialize agent session
  - [ ] Stream input prompts
  - [ ] Handle tool calls
  - [ ] Expose `canUseTool` permission hooks
- [ ] Context packing (`src/context-packer.ts`)
  - [ ] Selected element → structured prompt
  - [ ] Audit findings → constraint format
  - [ ] Design tokens → relevant subset
  - [ ] Attachment handling
- [ ] Permission UI in overlay
  - [ ] Show permission requests inline
  - [ ] Allow once / Always / Deny buttons
- [ ] Chat UI
  - [ ] Input field + send button
  - [ ] Streamed response display
  - [ ] Message history storage
  - [ ] Attachment preview

### Week 3-4: Design System Evaluation
- [ ] DESIGN.md parser (`src/design-system-parser.ts`)
  - [ ] Parse frontmatter + tables
  - [ ] Build token graph (3 layers)
  - [ ] Validate references
  - [ ] Compile to CSS custom properties
- [ ] Element selection
  - [ ] Click element → highlight
  - [ ] Get ElementRef (selector + source loc)
  - [ ] Store in state
- [ ] Audit on demand
  - [ ] Element audit button in Inspector tab
  - [ ] Run DesignSystemEvaluator.auditElement()
  - [ ] Display findings with severity colors
  - [ ] Show nearest tokens as suggestions

### Week 4-5: Versioning
- [ ] Shadow git setup (`src/version-store.ts`)
  - [ ] Initialize `.dial/versions/` as git object store
  - [ ] isomorphic-git or git CLI binding
  - [ ] Shadow commit on capture
- [ ] CDP screenshot (`src/screenshot-service.ts`)
  - [ ] Chrome instance detection / launch
  - [ ] Capture current viewport via `Page.captureScreenshot`
  - [ ] Store in `.dial/cache/shots/`
  - [ ] Fallback: html-to-image
- [ ] Version UI
  - [ ] Capture button in Versions tab
  - [ ] Thumbnail strip (previous 5-10)
  - [ ] Click → view full screenshot
  - [ ] Blink-diff between two versions (client-side)

### Week 5-6: Component Library & Polish
- [ ] Library search (`src/library-search.ts`)
  - [ ] Index registry.json + embeddings
  - [ ] Text search (BM25 via MiniSearch)
  - [ ] Filter chips by category
  - [ ] Thumbnail grid with hover state
- [ ] Library UI in sidebar
  - [ ] Search input
  - [ ] Category filter toggles
  - [ ] Component cards (name, preview, source)
  - [ ] Click → show install recipe
- [ ] Shell polish
  - [ ] Trigger button collapse/expand
  - [ ] Dock resize handle
  - [ ] Keyboard shortcut hints (⌘K, etc.)
  - [ ] Light/dark mode toggle
  - [ ] Settings (port, design system path, etc.)
- [ ] Testing on sample project
  - [ ] Dedalus dashboard (preferred test bed)
  - [ ] Run full workflow: select → audit → chat → capture → diff

---

## V1 (Phase 2) — 4-8 Weeks After MVP

### Canvas + Annotations
- [ ] Canvas layer (`src/overlay/drawing-canvas.tsx`)
  - [ ] Full-viewport canvas in shadow DOM
  - [ ] Perfect-freehand stroke mode
  - [ ] Shapes: arrow, rect, ellipse, text, element-lasso
  - [ ] Color + stroke width pickers
- [ ] Annotation pipeline
  - [ ] Render annotations onto screenshot
  - [ ] Send to agent with context
  - [ ] Store AnnotationDoc in version
- [ ] UI: Draw tab in overlay
  - [ ] Start/Stop Drawing toggle
  - [ ] Tool selector + color picker
  - [ ] Preview of annotation before submit

### Selection-Driven Recommendations
- [ ] Element primitive detection (`src/primitive-detector.ts`)
  - [ ] Heuristics: role, tag, classes
  - [ ] Map to Component-Gallery vocabulary
- [ ] Recommendation engine
  - [ ] Filter registry by element primitive
  - [ ] Suggest tier-1 before tier-2 before tier-3
  - [ ] Show top 3 with preview videos
  - [ ] In-element chip: "Suggested: Radix Button"

### Semantic Search
- [ ] Build registry embeddings offline
  - [ ] Quantize (fastembed) for size
  - [ ] Ship in `@dial/registry` package
- [ ] Embedding search in overlay
  - [ ] Query reranking via local embeddings
  - [ ] "Show me animated components like this"
  - [ ] Semantic category discovery

### Page-Level Audit + Diffs
- [ ] Page audit (`src/page-auditor.ts`)
  - [ ] Walk visible DOM (sampled, viewport-first)
  - [ ] Aggregate token adherence %
  - [ ] Palette drift detection
  - [ ] Spacing-scale violations
  - [ ] Type-scale violations
- [ ] Audit tab UI
  - [ ] Full-page audit button
  - [ ] Health score (large display)
  - [ ] Token coverage %
  - [ ] Top 10 violations (clickable → jump to element)
  - [ ] Design insights ("strong system compliance", "low health, focus on tokens")
- [ ] Audit diffs between versions
  - [ ] Score delta
  - [ ] Findings added/resolved (row-by-row)
  - [ ] Palette changes
  - [ ] Table diff view in overlay

### Tokens Panel
- [ ] Live token editor (`src/overlay/tokens-panel.tsx`)
  - [ ] Color picker (OKLCH)
  - [ ] Number sliders (radius, spacing)
  - [ ] Typography size selector
  - [ ] CSS-var hot-swap (update overlay's own CSS in real time)
- [ ] Writeback to DESIGN.md
  - [ ] On change: send `token.edit` message
  - [ ] Daemon compiles + Agent writes to file
  - [ ] Project auto-reloads (HMR + file watcher)

### Next.js Support
- [ ] Next.js plugin (`src/next-plugin.ts`)
  - [ ] Hook into `next.config.js`
  - [ ] Inject client script via instrumentation
  - [ ] Boot daemon with Next dev server
- [ ] Test on Next app

### Hermes + ACP Adapter
- [ ] ACP adapter interface
  - [ ] Generic protocol (session/new, session/prompt, permission flow)
  - [ ] Adapter pattern: Claude Code is one binding
- [ ] Hermes integration
  - [ ] Use ACP transport
  - [ ] Support persistent Hermes sessions
  - [ ] Reuse existing authentication

### Rule Plugins
- [ ] Plugin architecture (`src/rule-system.ts`)
  - [ ] Load `.dial/rules/*.ts`
  - [ ] Rule interface: `(element, tokens) => RuleViolation[]`
  - [ ] Ship 10 defaults, let teams add custom
- [ ] Example: spacing-grid rule
  - [ ] Enforce 4px/8px granularity

---

## V2 (Phase 3) — Future Enhancements

### Multi-Viewport Captures
- [ ] Capture matrix: desktop, tablet, mobile
- [ ] Layout shift detection
- [ ] Responsive audit report

### Preset A/B Testing
- [ ] "Show me this page under preset `dark`"
- [ ] Presets defined in DESIGN.md (color swaps, etc.)
- [ ] Side-by-side comparison

### Team-Shared Versions
- [ ] Sync `.dial/versions/` to a branch or external store
- [ ] View team's iterations
- [ ] Comment on versions

### Figma Integration
- [ ] Two-way sync of tokens
- [ ] Import annotations from Figma
- [ ] Export rendered states to Figma as artboards

### Marketplace
- [ ] Public registry of rule plugins
- [ ] Share design evaluation profiles

---

## Risk Mitigation & Validation

### Critical assumptions to validate early
1. **Audit noise** — computed-style→token matching on real codebases (Dedalus dashboard week 1)
2. **Source mapping** — reliable element→source-location (test with React Devtools fiber bridge)
3. **Agent latency** — edit round-trip feels like iteration, not ticketing (benchmark week 3)
4. **WebSocket stability** — reconnect logic under HMR reload cycles (test extensively)

### Testing strategy
- **Unit tests** — DesignSystemEvaluator, token matching, color nearest-neighbor
- **Integration tests** — WebSocket protocol, audit → chat → edit loop
- **E2E tests** — Full user workflows on sample app (Dedalus dashboard)
- **Visual regression** — Overlay rendering at different breakpoints, light/dark
- **Performance** — Audit speed on large DOM (1000+ elements), memory footprint

### Riskiest pieces (build these first, iterate)
1. DesignSystemEvaluator.auditElement() accuracy
2. Element source mapping reliability
3. Agent message round-trip latency
4. WebSocket reconnect + state recovery

---

## Team & Dependencies

### Tools/Services Needed
- Chrome for CDP screenshots (launch via `chrome-remote-interface` or bundled Puppeteer)
- Node 22+
- Vite (for bundling overlay)
- pnpm (monorepo)
- Dedalus dashboard (test project)

### External Packages (already listed in package.json)
- `express`, `ws`, `zod`
- `@anthropic-ai/claude-agent-sdk`
- `remark`, `culori` (design tokens)
- `isomorphic-git` (shadow versioning)
- `minisearch`, `fastembed-js` (search)
- `perfect-freehand` (drawing)
- `sharp` (image ops)
- `motion` (animation)

---

## Deployment & Distribution

### Package Structure
```
@kevinliu/design-ide/
  @dial/dev                         # Vite/Next plugins + daemon
  @dial/client                      # React overlay (tree-shakeable)
  @dial/protocol                    # zod schemas (shared)
  @dial/registry                    # Component index (versioned)
```

### npm Publishing
- Publish to npm under `@kevinliu` scope (or `@dial` if you want it public)
- Registry: npmjs.com
- CI: GitHub Actions (publish on tag)
- Documentation: ReadTheDocs or web artifact

### First Release (MVP)
- v0.1.0-alpha: Vite plugin + Hono daemon + Claude Code adapter
- Quick docs + example project
- Feedback cycle (Kevin uses it for 1-2 weeks, iterates)

---

## Documentation Needed

- [x] README.md (quick start, high-level features)
- [x] ARCHITECTURE.md (detailed design, data flows)
- [x] ARCHITECTURE_COMPREHENSIVE.md (Fable's sophisticated plan)
- [ ] API Reference (types, component library search, evaluator API)
- [ ] Setup Guide (Vite, Next, proxy modes)
- [ ] User Guide (chat workflow, annotations, versioning)
- [ ] Developer Guide (extending with rules, custom adapters)
- [ ] Video demo (2-3 min walkthrough of workflow)

---

## Success Metrics

### MVP
- [ ] Works on Dedalus dashboard (the reference project)
- [ ] Audit produces <5% false positive rate (off-token findings that aren't real)
- [ ] Chat loop (select → audit → message → edit) under 10 seconds end-to-end
- [ ] Version capture/restore works reliably (no data loss)
- [ ] Component library search finds relevant matches 80%+ of the time

### V1
- [ ] Drawing annotations are useful (Kevin uses them frequently)
- [ ] Recommendations reduce "what component should I use?" friction
- [ ] Audit diffs help Kevin make iteration decisions faster
- [ ] Tokens panel hot-editing workflow is faster than manual CSS editing

### V2+
- [ ] Team adoption (used across Dedalus projects)
- [ ] Public interest (stars, forks, contributions)

---

## Next Steps (Immediate)

1. **Week 1:** Vite plugin + daemon server
   - Make the injection work
   - Get WebSocket protocol flowing
   - Prove localhost:9999 serves the overlay

2. **Week 1-2:** Claude Code adapter
   - Initialize agent SDK
   - Stream a simple "hello" message
   - Show it in the Chat tab

3. **Week 2-3:** DESIGN.md parser + audit on demand
   - Load the project's DESIGN.md (or extract one)
   - Click element → see audit findings
   - This is where the tool's value becomes tangible

4. **By week 4:** Full MVP on Dedalus dashboard
   - All tabs working
   - Real workflow: select, audit, chat, capture
   - Document what works and what needs iteration

---

**Target:** Ship MVP v0.1-alpha to Kevin by week 6, iterate on real usage, ship V1 by week 14.

The architecture is solid. The remaining work is plumbing and polish. Start with the server infrastructure (Vite plugin + Hono) because everything downstream depends on the injection + WebSocket connection being rock-solid.
