# Design IDE — Design Contract

## Product Thesis

Design IDE is an instrument panel attached to the real application, not a chat box floating over a preview. It keeps visual intent, exact DOM context, agent execution, iterations, evidence, and durable design constraints connected.

## Visual Thesis

Editorial devtool meets architectural drafting table.

- Warm paper canvas, deep ink controls, one vermilion signal color, one electric-blue focus color.
- Visible 24px grid, restrained one-pixel lines, square operational geometry, and compact mono labels.
- Iowan/Baskerville editorial display type, Avenir/Gill Sans controls, and mono metadata; no generic rounded SaaS styling.
- The host application remains the focal object. Studio chrome should feel precise and dense without becoming visually loud.

## Interaction Thesis

- High-frequency controls respond immediately with little motion.
- The studio docks beside the app and can collapse to a narrow edge handle.
- Every consequential action produces evidence: audit findings, screenshot, source snapshot, agent message, or approval state.
- Destructive restore/delete actions require explicit confirmation. Restores create a rescue snapshot first.
- Keyboard route: Command/Ctrl+K opens the command surface; Command/Ctrl+Enter sends an agent message.
- Reduced-motion preferences disable nonessential transitions.

## Core Tokens

| Token | Value | Role |
| --- | --- | --- |
| `color.ink` | `#171512` | Primary text, strong controls, structural lines |
| `color.paper` | `#f4f0e8` | Studio canvas |
| `color.paper.raised` | `#fffdf8` | Raised cards and fields |
| `color.signal` | `#ef4f32` | Active state, warnings, primary visual signal |
| `color.focus` | `#2364ff` | Keyboard focus and linked evidence |
| `space.unit` | `4px` | Component rhythm |
| `space.layout` | `8px` | Layout rhythm |
| `radius.control` | `2px` | Operational controls |
| `motion.fast` | `120ms` | Hover and press response |
| `motion.panel` | `240ms` | Dock/collapse transition |

## Product Surfaces

1. **Studio** — current app, viewport presets, quick actions, proof summary, agent readiness.
2. **Brief** — objective, audience, visual direction, tension, forbidden clichés, fixtures, and proof criteria.
3. **Inspect** — DOM selection, element/page audits, task-specific spacing/color/motion requests, component-source routing.
4. **Agent** — persistent configured-agent thread with opt-in visual context and automatic brief context.
5. **History** — proof-carrying versions, comparison, revise/approve/reject/promote, and conservative restore.
6. **Design Board** — Kevin-selected fixtures and component-library routes, not a passive bookmarks feed.
7. **Tokens** — live color, space, radius, and motion controls with durable configuration writeback.

## Quality Rules

- Never audit Design IDE’s own chrome as part of the host application.
- Do not mix component libraries within one component family without a recorded reason.
- Do not call an X reference integrated until a workflow or evaluation surface owns its useful pattern.
- Do not claim reversible iteration if only a screenshot was saved; source snapshot state must be visible.
- Visual work is incomplete without real-browser verification.
