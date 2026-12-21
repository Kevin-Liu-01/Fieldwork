# Whiteboard Coverage Audit

Audited against the Design IDE specification captured in Kevin’s agent-OS whiteboard and harness/brain workflow plan on 2026-07-15.

| Whiteboard requirement | Status | Shipped contract |
| --- | --- | --- |
| Attach to localhost without replacing the app | Complete | Vite injection and a development-only manual script keep the running app as the canvas. |
| Preserve the agent thread | Complete | `.design-ide/session.json` survives reloads and persists typed brief, page/DOM, audit, drawing, response, error, and visual receipts with the message that produced them. |
| Frame the live website with prompt/result context | Complete | A drafting canvas with optional pixel rulers and an overlay inspector keeps the host viewport intact. |
| Keep high-frequency controls at the canvas edge | Complete | Click or right-click a component for local actions. Draw, Chat and Preview share the prompt dock. |
| Keep chats and their artifacts above the controls | Complete | Chat opens the transcript directly above the prompt, with artifacts under their messages. |
| Let the context rail disappear cleanly | Complete | The sidebar is independently toggleable, participates in workspace undo/redo, and keeps the prompt visible without changing host width. |
| Make workspace changes reversible | Complete | Command/Ctrl+Z and redo shortcuts restore navigation, settings, brief, token, filtering, capture, and status checkpoints; annotation strokes have independent history. |
| Preserve every meaningful UI state | Complete | Screenshot plus conservative source-tree snapshot per version. |
| Select exact DOM or visual region | Complete | DOM picker, stable selector, element audit, and screenshot annotation canvas. |
| Direct color, spacing, motion, and token controls | Complete for the harness | Live categorized tokens include color, space, radius, and motion; selected-element property actions create scoped agent instructions. |
| Screenshots and drawn annotations | Complete | Captures and composited drawings are stored as first-class evidence. |
| Configurable coding agent | Complete for local adapters | Codex, Claude, or no-agent mode share one typed adapter contract. |
| New version beside prior versions | Complete | Explicit two-up comparison and ordered parent-linked history. |
| Approve, revise, compare, and revert | Complete | Dedicated controls plus rescue-snapshot restore. |
| Promote durable decisions | Complete | Promote writes a managed approved contract to `DESIGN.md`; token edits persist to `design-ide.config.json`. |
| Vision Constructor before implementation | Complete | Persistent draft/locked brief records objective, audience, direction, tension, anti-patterns, fixtures, and acceptance criteria. |
| Connect brief, DOM, drawing, thread, and version | Complete | Every new version contains an evidence receipt and parent version pointer. |
| X examples as first-class integrations | Complete for supplied fixtures | Ten fixtures state the exact workflow or quality behavior they govern; favorites attach to the brief. |
| Project-aware component recommendations | Partial | Recommendations are routed by selected element and curated tier, but dependency inspection is not yet automatic. |
| Board routing by job/property/style/status/project/workflow | Partial | Kind, tags, full-text search, favorites, and brief attachment ship; user-defined project/status fields do not yet. |
| Arbitrary site/URL attachment | Partial | Controlled localhost apps work; arbitrary remote pages require a future browser-extension/CDP adapter. |
| User-added sites, screenshots, video, and diagrams | Not yet | The seeded reference model is ready, but ingestion/upload UI is not implemented. |
| Agent Machines backend | Not yet | The whiteboard left the API/ownership contract unresolved; local Codex and Claude adapters are the implemented boundary. |

## Necessary system additions made during audit

- Loopback-only daemon binding and origin enforcement prevent arbitrary websites from invoking local agents or restore/delete operations.
- Project-root verification prevents a Vite app from silently attaching to another project’s daemon on the same port.
- PNG type/size validation limits malformed or oversized evidence input.
- Native modal semantics, a keyboard-resizable context rail, pressed navigation states, labeled dock controls, visible focus, reduced motion, minimum target sizing, and workspace undo/redo make the harness keyboard-complete.
- Evidence receipts make the system debuggable: an iteration now states which brief, DOM scope, drawing state, and thread length produced it.

## Next release gates

1. Add an extension/CDP attachment adapter for arbitrary pages and framework-neutral installation.
2. Add user-ingested board assets with project/status/property/workflow fields and video/diagram previews.
3. Inspect package manifests before recommending component libraries.
4. Add perceptual diff overlays and source-map-to-component ownership.
5. Define the remote execution API before adding any Agent Machines or team evidence backend.
