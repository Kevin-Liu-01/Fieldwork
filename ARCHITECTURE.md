# Fieldwork Architecture

## Boundary

Fieldwork is a local development harness around a running web application. It owns visual context, design-system evaluation, agent routing, evidence, and iteration state. It does not own the host framework, production runtime, source repository, or coding-agent credentials.

## Runtime topology

```mermaid
flowchart LR
  APP["Running application"] --> OVERLAY["Injected right-side Fieldwork dock"]
  OVERLAY --> DOM["DOM picker and evaluator"]
  OVERLAY --> MEDIA["Screenshot and annotation capture"]
  OVERLAY <--> WS["Typed WebSocket protocol"]
  WS <--> DAEMON["Local Hono daemon"]
  DAEMON --> ROUTER["Runtime agent router"]
  ROUTER --> CODEX["Codex adapter + session"]
  ROUTER --> CLAUDE["Claude Code adapter + session"]
  DAEMON --> STATE[".fieldwork evidence store"]
  DAEMON --> CONFIG["fieldwork.config.json"]
  DAEMON --> CONTRACT["approved DESIGN.md contract"]
  AGENT --> SOURCE["Project source tree"]
  SOURCE --> APP
```

### Browser studio

`src/overlay/FieldworkPanel.tsx` is the single product entry point. It owns:

- one bounded right-side dock that overlays localhost without changing host document width or application breakpoints;
- a primary local-agent switchboard with live CLI readiness, activation, model, thinking effort, and busy state;
- one explicit selector for Conversation, Inspect, History, Overview, Brief, Library, and Tokens;
- one persistent action row for DOM selection, drawing, capture, and audit;
- provider-labelled persistent conversations;
- selected-version state and evidence actions inside History;
- persistent Vision Constructor brief;
- DOM selection through `ElementPicker`;
- element/page audit presentation;
- persistent multi-agent thread projection;
- live SVG annotations, a canvas export surface, reversible stroke history, and screenshot composition;
- iteration history and comparison controls;
- Design Board fixtures and component-source routes;
- a provenance-backed Fieldwork capability registry whose selected UI, motion, improvement, verification, and artifact routes become part of the brief and agent context;
- token preview/writeback controls;
- workspace undo/redo checkpoints and keyboard behavior.

Workspace undo/redo is an in-memory browser concern. Checkpoints restore local view state and send the existing typed persistence messages when a reversible value also owns durable daemon state, such as brief fields, token values, or version approval status. Drawing strokes use an independent canvas history while Draw is active, so undo never conflates a mark with a workspace navigation change. Focused text controls retain the browser's native editing history.

The overlay is marked with `data-fieldwork` and all capture/audit code must exclude those nodes. It is bundled as a single browser IIFE by esbuild.

Framework attachment is deliberately thin. Vite owns a development plugin; Next.js App Router uses the inert-by-default `FieldworkOverlay` client bridge from `@kevinliu/fieldwork/next`; other frameworks can inject the daemon script manually. All three routes converge on the same overlay bundle and typed daemon protocol.

The active presentation is split into `AgentSwitcher.tsx` and one standalone `agent-dock-theme.css.ts`. The switcher owns only agent identity and settings; `FieldworkPanel` owns orchestration and the typed protocol. Brand marks are bundled through `@thesvg/react`. The experimental perimeter chassis and layered themes were deleted when the product moved to one dock.

The dock keeps `html.dide-docked` at zero right margin so instrumentation never changes host breakpoints. At mobile widths it occupies a ten-pixel viewport inset. On short viewports, agent cards and composer controls compact while the transcript remains the only scrolling region.

### Local daemon

`src/daemon.ts` owns privileged local work:

- serving the overlay and design-system configuration;
- WebSocket coordination;
- runtime coding-agent discovery, settings persistence, and process execution;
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
  send(prompt: string, handlers: StreamHandlers, options?: AgentRunOptions): void;
  abort(): void;
  reset(): void;
}
```

The daemon creates one adapter and resumable conversation per supported provider. `.fieldwork/agents.json` stores activation, model, and effort settings. A message can target one or several active adapters; each stream carries a provider and response ID so the browser can interleave results without conflating them. Codex receives `--model` and `model_reasoning_effort`; Claude Code receives `--model` and `--effort`. The prompt pack includes only requested visual context. Codex uses workspace-write by default and Claude uses its edit-accepting permission mode.

The locked brief also carries selected capability IDs. `src/fieldworkCapabilities.ts` resolves those IDs into bounded agent instructions and required outputs. This makes skills and scripts visible to both the human and agent without pasting the entire Kevin-Wiki corpus into every request.

## Data contracts

`src/protocol.ts` contains discriminated client/server messages. Major flows:

```text
configure-agents → agents-configured
agent-message(providers[]) → provider-tagged agent-chunk* → agent-done | agent-error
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

The source snapshot copies the project while excluding dependency, build, VCS, and Fieldwork state directories. Restore first creates a rescue snapshot, then overlays captured files. It intentionally leaves newer files in place. This is safer than claiming a perfect destructive rollback.

## Design-system model

Design tokens have category and tier:

- primitive: raw ramps and values;
- semantic: role/intent;
- component: narrow local override.

The browser evaluator compares computed styles with configured values. Token coverage is the percentage of audited visible elements that match at least one token. The page audit excludes Fieldwork nodes, document chrome, hidden elements, and elements outside the viewport.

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
- `.fieldwork` state is local and gitignored.

## Verification contract

Before release:

1. `npm run type-check`
2. `npm test`
3. `npm run build`
4. `npm run demo:build`
5. Run the example application and Next.js showcase.
6. Exercise all seven dock views, agent readiness and settings, persistent page actions, collapse/reopen, context prompts, and responsive states in a graphical browser.
7. Confirm the browser console contains no application errors.

## Extension points

- framework injection adapters beyond Vite and Next.js App Router;
- source-map/component-owner lookup;
- native browser/CDP multi-viewport screenshots;
- diff overlays and perceptual metrics;
- workflow/doctor registry integration;
- team/shared evidence stores;
- deeper Sigil compiler and component-token integration beyond the managed `DESIGN.md` contract.
