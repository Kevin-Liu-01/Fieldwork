# Retired frame-system decision

Status: retired and removed from the runtime on 2026-08-27.

Fieldwork briefly explored a full-viewport perimeter chassis with SVG bays, a left version rail, a bottom tool dock, and a separate conversation tray. Browser testing showed that the construction competed with the application, duplicated navigation, and made the tool harder to understand.

The replacement is deliberately smaller:

```text
localhost page                         Fieldwork
┌──────────────────────────────┬────────────────┐
│                              │ header         │
│ real application             ├────────────────┤
│ remains the canvas           │ view + actions │
│                              ├────────────────┤
│                              │ one workspace  │
└──────────────────────────────┴────────────────┘
```

The active contract lives in [`DESIGN.md`](DESIGN.md). The implementation is `src/overlay/FieldworkPanel.tsx`, `src/overlay/AgentSwitcher.tsx`, and `src/overlay/agent-dock-theme.css.ts`.

The old frame modules and layered cream/studio themes were deleted. New work must not recreate detached rails, duplicate conversation surfaces, perimeter geometry, or hidden command navigation. Every capability should remain reachable through the single view selector or persistent action row.
