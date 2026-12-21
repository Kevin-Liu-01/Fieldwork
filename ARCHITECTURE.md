# Design IDE Architecture

## Boundary

Design IDE is a local development harness around a running web application. It owns visual context, design-system evaluation, agent routing, evidence, and iteration state. It does not own the host framework, production runtime, source repository, or coding-agent credentials.

## Runtime topology

```mermaid
flowchart LR
  APP["Running application"] --> OVERLAY["Injected Design IDE frame"]
  OVERLAY --> DOM["DOM picker and evaluator"]
  OVERLAY --> MEDIA["Screenshot and annotation capture"]
  OVERLAY <--> WS["Typed WebSocket protocol"]
  WS <--> DAEMON["Local Hono daemon"]
  DAEMON --> AGENT["Codex or Claude adapter"]
  DAEMON --> STATE[".design-ide evidence store"]
  DAEMON --> CONFIG["design-ide.config.json"]
  DAEMON --> CONTRACT["approved DESIGN.md contract"]
  AGENT --> SOURCE["Project source tree"]
  SOURCE --> APP
```

### Browser studio

`src/overlay/DesignIDEPanel.tsx` is the single product entry point. It owns:

- an overlay inspector, a prompt dock, a single application bar and optional rulers without changing the host document width;
- selected-version state and actions for the keyboard-accessible project menu;
- an independently toggleable conversation tray at the prompt with message-level artifact receipts;
- compact projection of the last prompt/result and latest visual receipt around the live website;
- persistent Vision Constructor brief;
- DOM selection through `ElementPicker`;
- element/page audit presentation;
- persistent agent thread projection;
- live SVG annotations, a canvas export surface, reversible stroke history, and screenshot composition;
- iteration history and comparison controls;
- Design Board fixtures and component-source routes;
- token preview/writeback controls;
- animated context-view routing, workspace undo/redo checkpoints, command routing, and keyboard behavior.

Workspace undo/redo is an in-memory browser concern. Checkpoints restore local view state and send the existing typed persistence messages when a reversible value also owns durable daemon state, such as brief fields, token values, or version approval status. Drawing strokes use an independent canvas history while Draw is active, so undo never conflates a mark with a workspace navigation change. Focused text controls retain the browser's native editing history.

The overlay is marked with `data-design-ide` and all capture/audit code must exclude those nodes. It is bundled as a single browser IIFE by esbuild.

The header, pointer-tracking `CanvasRulers`, `VersionRail` and floating tools live in the overlay. Rulers track viewport coordinates via scoped CSS variables, not React renders.

The right inspector overlays the website. Only the available work area of the overlay changes when the inspector opens. The dock translates just enough to avoid the inspector. Chat opens above it without reflowing the prompt. Ruler drags and device presets share one preview iframe, preserving its state between resizes. A drag records one undo checkpoint.

### Local daemon

`src/daemon.ts` owns privileged local work:

- serving the overlay and design-system configuration;
- WebSocket coordination;
- coding-agent process execution;
- persisted conversation history and per-message artifact receipts;
- screenshots, drawings, version metadata, and source snapshots;
- token configuration writeback;
- evidence-linked approval status and explicit promote/restore/delete requests.

The browser never receives filesystem authority directly.

### Agent adapters

`AgentAdapter` is the provider boundary:

```ts
interface AgentAdapter {
  provider: 'codex' | 'claude';
  isAvailable(): boolean;
  busy: boolean;
  send(prompt: string, handlers: StreamHandlers): void;
  abort(): void;
}
```

The prompt pack includes only requested context: page URL, selected selector, element audit, page audit, or annotated screenshot path. Codex uses workspace-write by default. Claude uses its edit-accepting permission mode. The CLI exposes the chosen provider instead of silently falling back between agents.

## Data contracts

`src/protocol.ts` contains discriminated client/server messages. Major flows:

```text
agent-message → agent-chunk* → agent-done | agent-error
capture-version → version-saved
brief-update → brief
update-version → version-updated
promote-version → version-updated + DESIGN.md contract
restore-version(confirm:true) → version-restored
token-update → token-updated
drawing-snapshot → drawing-saved (+ optional agent stream)
```

Conversation and version messages have durable IDs and timestamps. Conversation messages can include typed artifact receipts for the brief, page or selected DOM, audit, drawing, agent response, error, and linked visual evidence. Version records can include audit health, token coverage, decision status, and whether a workspace snapshot exists.

## Iteration model

An iteration is proof-carrying:

```text
visual state
  + locked or draft brief
  + optional page/element audit and selected DOM
  + optional drawing and agent-thread receipt
  + human note
  + screenshot
  + source-tree snapshot
  + approval status
```

The source snapshot copies the project while excluding dependency, build, VCS, and Design IDE state directories. Restore first creates a rescue snapshot, then overlays captured files. It intentionally leaves newer files in place. This is safer than claiming a perfect destructive rollback.

## Design-system model

Design tokens have category and tier:

- primitive: raw ramps and values;
- semantic: role/intent;
- component: narrow local override.

The browser evaluator compares computed styles with configured values. Token coverage is the percentage of audited visible elements that match at least one token. The page audit excludes Design IDE nodes, document chrome, hidden elements, and elements outside the viewport.

Token edits update a browser CSS variable and the local configuration. The application chooses whether those variables are already canonical or require later agent promotion into its token compiler.

## Fixture model

`src/designFixtures.ts` seeds the board with Kevin-selected examples. Every fixture declares:

- stable fixture ID;
- source and URL;
- type and tags;
- the exact reason it matters.

This allows visual examples to become testable product expectations instead of an unstructured inspiration feed.

## Safety and authority

- Agent context is opt-in in the composer.
- The daemon binds only to `127.0.0.1`, accepts only the exact configured host-app origin for HTTP/WebSocket browser access, and validates PNG capture size/type without crashing on rejected input.
- A Vite app will not reuse a daemon owned by a different project root.
- The daemon never serializes agent credentials.
- Restore and delete require explicit UI confirmation.
- Restore creates a rescue snapshot.
- Auto-approved agent execution is an explicit dangerous option.
- The package applies only during development when used as a Vite plugin.
- `.design-ide` state is local and gitignored.

## Verification contract

Before release:

1. `npm run type-check`
2. `npm test`
3. `npm run build`
4. Run the example application.
5. Exercise the frame, tool dock, context views, Inspect, agent readiness, Evidence, Sources, Colors, commands, collapse/resizing, and responsive states in a graphical browser.
6. Confirm the browser console contains no application errors.

## Extension points

- framework injection adapters beyond Vite;
- source-map/component-owner lookup;
- native browser/CDP multi-viewport screenshots;
- diff overlays and perceptual metrics;
- workflow/doctor registry integration;
- team/shared evidence stores;
- deeper Sigil compiler and component-token integration beyond the managed `DESIGN.md` contract.
