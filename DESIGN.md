# Fieldwork design contract

Fieldwork is one local-agent dock attached to the real application. The localhost page stays visible and remains the canvas.

## Product shape

- One fixed panel on the right; closing it leaves a small reopen handle.
- One native view selector reaches Conversation, Inspect, History, Overview, Brief, Library, and Tokens.
- One persistent row owns Select, Draw, Capture, and Audit. Views do not repeat those controls.
- Conversation starts with local agent activation, model, and thinking level, followed by the transcript and one composer.
- Codex and Claude Code use provider icons from `@thesvg/react`.
- Contextual DOM and drawing prompts appear beside the thing being changed.

## Visual system

- Warm white surfaces, graphite text, one-pixel neutral borders, and restrained orange focus.
- System sans-serif only. The overlay does not depend on host fonts.
- No ornamental frame geometry, detached rails, glass effects, elevation stack, or decorative animation.
- Compact controls remain legible and keyboard reachable.
- Motion is limited to 150ms state feedback, uses a `.97` pressed scale, and respects reduced motion.

## Evidence and safety

- Messages retain page, DOM, audit, drawing, response, error, and visual receipts.
- History can compare, revise, approve, reject, promote, delete, and conservatively restore captured iterations.
- Restore and delete require confirmation; restore first creates a rescue snapshot.
- Fieldwork chrome is excluded from host capture and audit.
- Command/Ctrl+Enter sends; Command/Ctrl+Z and redo restore workspace changes. Drawing maintains its own stroke history.

## Completion rule

All seven views, both agent settings paths, contextual prompts, desktop/mobile layout, TypeScript checks, tests, builds, and the browser console must be verified before release.
