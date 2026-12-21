# Design IDE — Design Contract

## Product Thesis

Design IDE is an instrument panel attached to the real application, not a chat box floating over a preview. It keeps visual intent, exact DOM context, agent execution, iterations, evidence, and durable design constraints connected.

## Visual Thesis

**Drafting table.** The mark is built from a single upright, a D bowl, and three outward arms that finish the E. Use the standalone mark in the toolbar next to the project, reserving the full wordmark for documentation.

- The website is the canvas. Pair pixel scales and blue pointer ticks with direct component actions, a single prompt dock and a neutral top bar. Avoid decorative perimeter geometry.
- Blue identifies the primary action, selection, focus and live activity. Pair state color with text or an icon. Completion and error use distinct temporary signals.
- Use bundled Katagami Round for the interface, mono only for technical values. Never restyle the host typography.
- The agent prompt is the fastest route from intent to implementation. Expose Edit/Explore through a labeled mode menu, with dictation and submit beside the prompt; keep long conversations and artifacts in the workspace. An activity meter, last saved line, and elapsed time make individual edits observable without opening a panel.
- Build actions on the 24-unit grid in [StudioIcons](src/overlay/StudioIcons.tsx). Use the locally bundled [Lobe Icons](https://github.com/lobehub/lobe-icons) marks for Codex and Claude Code only when identifying the provider.

## Interaction Thesis

- Hover Preview to reveal the saved page. Leave to return, click to stay, or press P to preview edits. Escape returns to the editor without changing source.
- See [the canvas contract](FRAME-SYSTEM-SPEC.md) for placement and motion. The right inspector overlays the page, never resizing it.
- Preview versions beside the project name or open History. Selecting a version does not restore source.
- Default views summarize prompt/result, context, and the latest visual receipt; progressive disclosure, direct tools, and Command/Ctrl+K reveal deeper capability without stacking explanatory text in the primary frame.
- Every consequential action produces evidence: audit findings, screenshot, source snapshot, agent message, or approval state.
- Destructive restore/delete actions require explicit confirmation. Restores create a rescue snapshot first.
- Keyboard route: Command/Ctrl+K opens the command surface; Command/Ctrl+Enter sends an agent message; Command/Ctrl+Z undoes workspace changes; Command/Ctrl+Shift+Z or Ctrl+Y redoes them. Native text-field history remains native.
- Drawing strokes have their own undo/redo history while annotation mode is active; reversible workspace history covers navigation, view settings, brief edits, filters, capture settings, tokens, and version status.
- Reduced-motion preferences disable nonessential transitions.

## Core Tokens

| Token | Value | Role |
| --- | --- | --- |
| `--metal` | `#202124` | Canvas tools and panels |
| `--well` | `#141518` | Recessed fields |
| `--tile` | `#303136` | Raised surface |
| `--text` | `#f6f7fb` | Primary type |
| `--muted` | `#c0c4cd` | Secondary labels |
| `--accent` | `#2498ff` | Signal |
| `--tint` | `#8ac7ff` | Focus, marks and selected text |
| `--feedback` | `140ms` | Press and hover |
| `--enter` | `180ms` | Reveal |
| `--spring` | `255ms` | Panel transitions |

## Product Surfaces

1. **Frame** — the running app, viewport presets, last prompt/result, proof state, and latest selection picture.
2. **Dock** — Draw, the prompt, Chat and Preview stay anchored together. Click a component to target it, or right-click for the full menu.
3. **Conversation** — Chat reveals the transcript above the prompt with artifacts following each message.
4. **Inspector** — Styles, Inspect, Ideas and History. Settings opens colors, typography, tokens, audits and the brief.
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
