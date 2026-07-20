# Design IDE — Design Contract

## Product Thesis

Design IDE is an instrument panel attached to the real application, not a chat box floating over a preview. It keeps visual intent, exact DOM context, agent execution, iterations, evidence, and durable design constraints connected.

## Visual Thesis

Precision instrument meets quiet wearable hardware.

- Frosted silver, graphite, and white define the chrome; status is communicated by labels, symbols, depth, and weight instead of a rainbow of semantic colors.
- One-pixel graphite edges, inset metal highlights, continuous segmented borders, chamfered cutouts, and restrained inner radii create a premium hardware surface without ornamental linework.
- ABC Monument Grotesk is the preferred interface family, with Monument Grotesk and Helvetica Neue fallbacks; PP Monument Extended is reserved for display moments when available. Mono remains limited to receipts and technical metadata.
- Color appears only when color itself is the material being edited, such as token or drawing controls.
- The host application remains the focal object. Context lives in a right rail and high-frequency actions live in a compact bottom dock.

## Interaction Thesis

- The implemented unified geometry, integrated navbar, rounded bay system, and left-side version navigator are specified in [`FRAME-SYSTEM-SPEC.md`](FRAME-SYSTEM-SPEC.md).
- High-frequency controls respond immediately; context-view swaps use a brief directional reveal so spatial changes remain legible.
- The IDE chassis is flush with every viewport edge. Its resizable right instrument bay overlays the live canvas instead of changing document width, joins directly to the top and bottom rails, and can be fully toggled without disturbing the host layout.
- The bounded perimeter rails, SVG-backed navbar bays, sidebar bridge, conversation tray, and one seven-action trapezoid read as a connected frame. Rounded Bézier shoulders and overlapping same-material junctions translate the original whiteboard silhouette into flat UI geometry without ornamental linework.
- A compact left version rail previews visual iterations on hover or focus and selects them on click without restoring source. It becomes horizontal on mobile and exposes Evidence, Compare, and Revise from the preview.
- The message/artifact tray is independently toggleable above the trapezoid. It rests as a narrower collapsed capsule, expands only when requested, and keeps every visible message's relevant brief, page/DOM, audit, drawing, response, error, and visual receipts immediately below the message content.
- Default views summarize prompt/result, context, and the latest visual receipt; progressive disclosure, direct tools, and Command/Ctrl+K reveal deeper capability without stacking explanatory text in the primary frame.
- Every consequential action produces evidence: audit findings, screenshot, source snapshot, agent message, or approval state.
- Destructive restore/delete actions require explicit confirmation. Restores create a rescue snapshot first.
- Keyboard route: Command/Ctrl+K opens the command surface; Command/Ctrl+Enter sends an agent message; Command/Ctrl+Z undoes workspace changes; Command/Ctrl+Shift+Z or Ctrl+Y redoes them. Native text-field history remains native.
- Drawing strokes have their own undo/redo history while annotation mode is active; reversible workspace history covers navigation, view settings, brief edits, filters, capture settings, tokens, and version status.
- Reduced-motion preferences disable nonessential transitions.

## Core Tokens

| Token | Value | Role |
| --- | --- | --- |
| `color.ink` | `#171a1e` | Graphite edges, primary text, focus, status, and strong controls |
| `color.paper` | `#e9ebea` | Frosted silver frame canvas |
| `color.paper.raised` | `rgba(250, 251, 250, 0.48)` | Raised glass-metal cards and fields |
| `color.signal` | `#171a1e` | Active state and primary visual signal |
| `color.focus` | `#2d3238` | Keyboard focus and linked evidence |
| `space.unit` | `4px` | Component rhythm |
| `space.layout` | `8px` | Layout rhythm |
| `radius.control` | `2px` | Operational controls |
| `motion.fast` | `120ms` | Hover and press response |
| `motion.panel` | `240ms` | Dock/collapse transition |

## Product Surfaces

1. **Frame** — the running app, viewport presets, last prompt/result, proof state, and latest selection picture.
2. **Tool trapezoid** — Colors, Chat, DOM, Capture, Draw, Audit, and More share one connected high-frequency control surface.
3. **Conversation tray** — toggleable recent messages with message-level artifact receipts; Full thread opens the durable conversation surface.
4. **Context rail** — toggleable switchable Frame, Brief, Evidence, and Sources views; Inspect, Thread, and Colors open directly from actions.
5. **Brief** — objective, audience, visual direction, tension, forbidden clichés, fixtures, and proof criteria.
6. **Inspect** — DOM selection, element/page audits, task-specific spacing/color/motion requests, component-source routing.
7. **Thread** — persistent configured-agent conversation with opt-in visual context and automatic brief context.
8. **Evidence** — proof-carrying versions, comparison, revise/approve/reject/promote, and conservative restore.
9. **Sources** — Kevin-selected fixtures and component-library routes, not a passive bookmarks feed.
10. **Colors** — live color, space, radius, and motion controls with durable configuration writeback.

## Quality Rules

- Never audit Design IDE’s own chrome as part of the host application.
- Do not mix component libraries within one component family without a recorded reason.
- Do not call an X reference integrated until a workflow or evaluation surface owns its useful pattern.
- Do not claim reversible iteration if only a screenshot was saved; source snapshot state must be visible.
- Visual work is incomplete without real-browser verification.
