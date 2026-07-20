# Design IDE Frame System v2

Status: implemented  
Scope: frame geometry, integrated navigation, disclosure surfaces, and version navigation  
Reference implementation target: `src/overlay/DesignIDEPanel.tsx`

## Intent

The frame should feel like one continuous piece of precision hardware that has formed around the live website and the tools currently in use.

It is not:

- a rectangular header plus an unrelated sidebar and toolbar;
- a collection of outlined cards;
- a decorative border drawn on top of empty space;
- a fixed shape that forces tools to fit inside it.

It is:

- a thin outer chassis;
- a set of occupied material bays connected to that chassis;
- transparent cutouts wherever no control or status needs backing;
- a geometry system that changes shape while controls retain stable screen positions.

The memorable behavior is that the controls do not move to accommodate the frame. The frame flows around the controls.

## Reference findings

### Sazabi

[Sazabi](https://www.sazabi.com/) separates the frame into multiple construction techniques:

1. A static outer ring uses a full-viewport element with two masks and `mask-composite: exclude`. The live site remains visible through the center.
2. Header bays are separate SVG fills. The centered brand bay is a curved SVG path rather than a rounded rectangle.
3. Buttons and bays are joined with small SVG concave-corner pieces. These hide the seam and make separate DOM elements read as one material.
4. The navbar itself is transparent and positioned inside the frame geometry. Only the necessary bays have a filled backing.
5. Frame visibility and header bays animate in sync. Sazabi uses GSAP and MorphSVG for path transitions.
6. Its custom scrollbar has a 28px interaction zone, a 14px visual shell, a narrower internal track, concave corner caps, pointer dragging, track clicking, widening on interaction, and delayed auto-hide.

Sazabi also uses progressive enhancement for rounded cutouts: polygon fallbacks plus `clip-path: shape()` curves in browsers that support it.

### Preview Rail and Codex

The [beUI Preview Rail](https://beui.dev/components/motion/preview-rail) models every destination as a compact tick. Hovering or focusing one tick creates a local pyramid:

| Distance from hovered tick | Scale |
| --- | --- |
| Current | `1` |
| One away | `0.68` |
| Two away | `0.44` |
| Remaining | `0.25` |

It uses a separate preview layer, a shared `layoutId`, spring layout motion, and keyboard focus behavior. The rail remains compact because only the nearby ticks expand.

The OpenAI Developers reference describes the same interaction for long Codex threads: hover the gutter to preview nearby turns, then click to jump directly to one. For Design IDE, the destinations are visual versions instead of conversation turns.

## Frame topology

```text
╭─ brand/nav bay ───── transparent cutout ───── utility bay ─╮
│                                                             │
│  ╷ version rail                       context bay ╭────────╮ │
│  ├─ ticks        LIVE WEBSITE                      │        │ │
│  ├─             transparent canvas                 │        │ │
│  ├─                                                │        │ │
│  ╵                                                 ╰────────╯ │
│                                                             │
│                 ╭─ conversation capsule ─╮                  │
╰─────────────────╯    tool dock bay       ╰──────────────────╯
```

The apparent frame has five parts:

1. **Outer ring** — always describes the live website perimeter.
2. **Top bays** — brand/navigation and utility controls; no full-width header fill.
3. **Right bay** — the toggleable context sidebar.
4. **Bottom bay** — the connected tool dock and optional conversation capsule.
5. **Left version rail** — a narrow temporal navigation instrument attached to the frame.

## Geometry model

### One state model

Frame geometry derives from a single state object:

```ts
interface FrameGeometryState {
  viewportWidth: number;
  viewportHeight: number;
  sidebarOpen: boolean;
  sidebarWidth: number;
  conversationOpen: boolean;
  conversationExpanded: boolean;
  versionRailVisible: boolean;
  versionCount: number;
  compact: boolean;
}
```

No component should independently invent its own notch, offset, or attachment line. Geometry is calculated once and shared as CSS variables or SVG path data.

### Stable anchors

These controls retain stable anchors:

- brand and project identity: top-left;
- frame title/current website: top-center;
- feedback, history, commands, and sidebar toggle: top-right;
- context sidebar: right edge;
- tool dock: bottom-center of the available canvas;
- conversation capsule: centered above the tool dock;
- version rail: left edge, vertically centered.

Opening or closing a surface changes the material path around these anchors. It should not produce a page-layout shift.

### Rounded vertices

Use rounded chamfers, not sharp polygon corners and not generic rounded rectangles.

Every direction change has a curve radius:

| Vertex | Radius |
| --- | --- |
| Outer viewport corner | `22px` |
| Major bay shoulder | `14px` |
| Concave attachment | `10px` |
| Small control socket | `6px` |
| Operational control | `3px` |

Preferred SVG commands:

- `Q` for compact ninety-degree rounded turns;
- `C` for long bay shoulders and asymmetric transitions;
- arcs only for true circular corners.

Sharp `L`-to-`L` turns are reserved for selected-state indicators and measurement ticks.

### Material and border construction

The frame should be primarily perceived through fill, not outlines.

```css
--frame-metal-top: rgba(255, 255, 255, 0.58);
--frame-metal-bottom: rgba(198, 203, 202, 0.38);
--frame-edge: rgba(23, 26, 30, 0.30);
--frame-seam: rgba(23, 26, 30, 0.15);
--frame-highlight: rgba(255, 255, 255, 0.42);
--frame-shadow: rgba(15, 19, 23, 0.12);
```

Rules:

- one outer edge at most;
- one inner highlight where material needs depth;
- internal separators use `--frame-seam`, not the outer edge color;
- adjacent bays must not each draw their own shared border;
- inactive controls should rely on spacing and tonal change before adding a line;
- no pure black border around frosted surfaces;
- no more than two visible parallel frame lines.

## Rendering architecture

### Layer 1: bounded perimeter rails

Render the outer perimeter as four narrow fixed rails:

```css
.frame-rail-top,
.frame-rail-bottom {
  right: 0;
  left: 0;
  height: var(--frame-thickness);
}

.frame-rail-left,
.frame-rail-right {
  top: var(--frame-thickness);
  bottom: var(--frame-thickness);
  width: var(--frame-thickness);
}
```

The rails share the exact bay gradient and edge tokens. They overlap at the corners and remain static when disclosure state changes. This avoids both a full-viewport painted background and a full-viewport mask compositor layer.

### Layer 2: SVG material bays

Render the top navigation bays, sidebar bridge, bottom dock bay, and conversation socket as SVG paths.

Reasons:

- curves remain exact at every viewport size;
- each SVG is bounded to its own small bay, avoiding the black-tile compositor failures seen with viewport-sized SVG and HTML clip paths;
- disclosure replaces or resizes only the relevant local paint surface;
- the frame fill and edge stroke share the same material tokens;
- bays overlap the static rails and one another at their joints without leaving gaps.

Each bay should expose:

```ts
interface FrameBay {
  id: 'top-nav' | 'top-utility' | 'sidebar' | 'tool-dock' | 'conversation';
  path: string;
  interactiveBounds: DOMRectLike;
  visible: boolean;
}
```

### Layer 3: welded overlaps

Join adjacent bays with 2–20px same-material overlaps. The higher bay hides the lower bay's terminal stroke, so a junction reads as one folded surface instead of two bordered cards. Detached concave corner pieces are reserved for cases where a local path cannot form the shoulder itself.

### Fallbacks

- Primary: bounded SVG paths for material bays.
- Static perimeter: four standard DOM rails with the shared gradient.
- Optional CSS-only shapes: `clip-path: shape()` where supported.
- Fallback: polygon paths with more points approximating the curve.
- Do not render or animate a viewport-sized SVG, mask, or `clip-path` polygon.

## Integrated navbar

The navbar becomes part of the frame instead of sitting on a full-width header rectangle.

### Structure

- The outer ring supplies a thin top edge.
- The top-left material bay thickens around brand, project, and primary navigation.
- A shallow center bridge contains the current website/frame title.
- The top-right material bay thickens around status, Feedback, undo/redo, commands, and sidebar disclosure.
- The spaces between these bays are transparent and show the website beneath.

### Behavior

- Controls retain their current horizontal alignment.
- On narrow desktop widths, the center bridge retracts first.
- Navigation labels compress to icons only after the transparent gaps have closed.
- Opening the right sidebar extends the utility bay into the sidebar bridge.
- Hiding the sidebar retracts the bridge while leaving the outer top edge intact.
- Pointer events exist only on controls; empty portions of the frame remain transparent to the page.

## Bottom dock and conversation socket

The bottom dock is a material bay growing upward from the outer ring.

- The toolbar itself remains 390px desktop maximum.
- The frame path rises into two rounded shoulders around it.
- The conversation capsule occupies a centered socket above the toolbar.
- Collapsed capsule width remains smaller than the toolbar.
- Expanding the capsule grows its bay upward and slightly outward while remaining inside the toolbar shoulders.
- The frame path morphs around the capsule; the toolbar and capsule anchors do not move.
- When the capsule closes, the socket retracts into a shallow center step instead of leaving an unrelated rectangle.

## Right context bay

- The context surface remains an overlay.
- Its outside edge is the viewport ring.
- Its inside edge is a curved material branch from the top and bottom frame.
- One concave notch may mark the resize handle, but it should be shallow and rounded.
- Closing the bay moves the website's right perimeter to the viewport edge.
- The rest of the frame should morph continuously during the close rather than snapping between unrelated borders.

## Left version rail

### Purpose

The version rail is a temporal navigator for visual iterations. It selects versions quickly without opening the entire Evidence panel.

It does not restore source code on click.

### Position

```text
visual shell: 12px wide
interaction zone: 32px wide
top: 22vh
bottom: 18vh
frame attachment: left outer ring
preview: opens to the right
```

The interaction zone can extend into the website because it is invisible until the pointer is near the rail.

### Ordering

- oldest version at the top;
- newest version at the bottom;
- the currently selected version remains visibly longer;
- approved versions use a double tick;
- rejected versions use a low-opacity broken tick;
- draft versions use a single tick;
- the latest version may carry a small terminal cap.

Status must remain legible without introducing new colors.

### Tick behavior

Recommended scale pyramid:

| Distance | Tick length |
| --- | --- |
| Hovered/focused | `18px` |
| One away | `12px` |
| Two away | `8px` |
| Remaining | `4px` |
| Selected, not hovered | `10px` |

Use spring motion:

```ts
{
  type: 'spring',
  stiffness: 360,
  damping: 32,
  mass: 0.6
}
```

### Preview behavior

Hover or keyboard focus reveals a floating preview aligned to the tick:

- screenshot thumbnail;
- version name and timestamp;
- audit score when present;
- brief/DOM/drawing/thread receipt summary;
- approval status;
- actions: Open Evidence, Compare, Revise.

The card clamps inside the viewport and uses a shared layout transition between ticks.

Clicking a tick:

1. selects that version;
2. updates the Frame overview's selection picture;
3. pins the preview until Escape or outside click;
4. does not restore files.

Restoration remains an explicit confirmed action inside Evidence.

### Keyboard behavior

- `ArrowUp` / `ArrowDown`: move through versions;
- `Home` / `End`: oldest/latest;
- `Enter`: select and pin preview;
- `Escape`: close preview and return focus to the rail;
- roving `tabIndex` keeps one rail item in the normal tab order;
- every tick has a version-name accessible label.

### Empty and dense states

- zero versions: rail is absent;
- one version: one selected tick with no pyramid;
- up to 24 versions: one tick per version;
- more than 24: preserve important versions and spatially bucket intermediate drafts;
- approved, selected, compared, and latest versions are never hidden by bucketing.

## Motion system

### Frame morph

- duration: `260–320ms`;
- easing: `cubic-bezier(0.16, 1, 0.3, 1)`;
- interruptible;
- path states must use compatible command ordering when animated with Motion;
- use GSAP MorphSVG only if arbitrary path normalization becomes necessary.

Real-browser verification found that even atomic replacement of a full-viewport
SVG could produce transient compositor tiles. The chassis therefore uses stable
perimeter rails and bounded local SVGs only. Motion is reserved for local layout,
presence, and preview transitions; the attached content surfaces carry the
perceived transition while their small backing bays enter, exit, or resize.

### Layout motion

Use Motion layout animation for:

- version preview movement;
- conversation capsule expansion;
- selected version thumbnail transitions;
- sidebar content entering after the material bay begins moving.

Do not use layout scaling on the outer frame edge. It distorts one-pixel lines.

### Sequence

For a surface opening:

1. frame geometry reflows around the stable anchor;
2. local content fades/slides into the new bay;
3. inner separators arrive at final opacity with the content.

For closing:

1. content exits;
2. frame bay retracts;
3. outer ring settles last.

Reduced-motion mode snaps geometry and uses opacity only.

## Responsive behavior

### Desktop

- all five frame regions available;
- sidebar overlays at 300–380px;
- version rail visible when versions exist;
- navbar remains integrated into top bays.

### Compact desktop/tablet

- center title bridge retracts;
- frame geometry remains continuous;
- version rail uses preview thumbnails at reduced width;
- sidebar can become full-height while remaining an overlay.

### Mobile

- outer ring reduces to 3px;
- navbar becomes two bays: brand and Menu;
- context bay becomes a full-screen attached sheet;
- tool dock remains attached at bottom;
- version rail becomes a horizontal tick rail between the top bays and context sheet;
- hover previews become press-to-preview sheets.

## Implementation boundaries

Recommended new modules:

```text
src/overlay/frame/
  FrameChassis.tsx
  frameGeometry.ts
  FrameBay.tsx
  ConcaveCorner.tsx
  VersionRail.tsx
  frame-motion.ts
```

`DesignIDEPanel.tsx` owns state and actions. The frame modules own geometry and presentation only.

The version rail receives versions and emits selection intent:

```ts
interface VersionRailProps {
  versions: VersionRecord[];
  selectedId?: string;
  compareIds: string[];
  onSelect(id: string): void;
  onOpenEvidence(id: string): void;
  onCompare(id: string): void;
}
```

## Acceptance criteria

- The navbar no longer reads as a full-width rectangular bar.
- Empty header and frame regions reveal the live website.
- All major vertices use visible rounded curves.
- The frame uses one coherent edge system without doubled adjacent borders.
- Sidebar, conversation, and dock transitions reflow the material around stable controls.
- Hiding the sidebar preserves a complete website perimeter.
- The left rail selects versions without opening Evidence first.
- Hovering/focusing a rail tick produces the local tick pyramid and a version preview.
- Clicking a version never restores files.
- The frame remains keyboard complete.
- Reduced-motion behavior is complete.
- No animated viewport-sized HTML clip path is introduced.
- Desktop and mobile screenshots show no compositor tiles, detached seams, or content reflow.

## Delivery sequence

1. Build `FrameChassis` with bounded perimeter rails and current controls.
2. Move the navbar into SVG-backed top bays; remove the full-width header fill.
3. Replace current CSS frame edges with the shared geometry source.
4. Attach the bottom dock and conversation socket to the chassis.
5. Attach the sidebar bridge and verify open/close morphs.
6. Add the left `VersionRail` with selection and preview only.
7. Add compare shortcuts and dense-version bucketing.
8. Run reduced-motion, keyboard, desktop, mobile, and compositor verification.

## Implementation receipt

Implemented on 2026-07-16:

- `FrameChassis` renders four bounded perimeter rails and up to six local SVG-backed material bays without a viewport-sized paint surface.
- the active chassis uses stable local bay coordinates; `frameGeometry` retains tested normalized reference states.
- overlapping same-material paths provide the curved seam treatment at bay junctions.
- the navbar is transparent and occupies top bays instead of a full-width bar;
- the sidebar is an attached overlay and never changes host document width;
- the conversation capsule and seven-action dock share the bottom chassis;
- `VersionRail` provides the distance-based tick pyramid, screenshot preview,
  select, Evidence, Compare, and Revise actions without restoring files;
- rail selection participates in workspace undo/redo;
- mobile uses a horizontal version rail and preserves all seven dock actions;
- ABC Monument Grotesk is the primary interface family, with local Monument
  fallbacks and mono restricted to receipts;
- Motion owns local rail/presence transitions and reduced-motion behavior;
- viewport-sized SVG/mask layers, path interpolation, and the previous host-body
  force-repaint hook were removed after transition-time pixel verification
  exposed compositor tiles.

Verification:

- 7 Vitest files, 13 tests;
- TypeScript and production bundle pass;
- 1440×900 desktop, 1120/1024/820 compact layouts, sidebar transition frames,
  expanded conversation, version preview, and true 390×844 mobile emulation inspected;
- zero horizontal overflow at 390px and no black compositor tiles after the
  repaint hook removal.

## Sources

- [Sazabi live site](https://www.sazabi.com/)
- [beUI Preview Rail source and demo](https://beui.dev/components/motion/preview-rail)
- [OpenAI Developers navigation-rail announcement](https://x.com/OpenAIDevs/status/2070922866816852431)
- [Motion SVG path animation](https://motion.dev/docs/react-svg-animation)
- [Motion layout animation](https://motion.dev/docs/react-layout-animations)
- [MDN `mask-composite`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-composite)
- [MDN `shape()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/basic-shape/shape)
- [GSAP MorphSVG](https://gsap.com/docs/v3/Plugins/MorphSVGPlugin/)
