# Drafting canvas

The running app is the canvas. Do not change its layout, typography or viewport to accommodate tools. Do not draw an ornamental border around the page.

- Project and versions belong on the left of the header. Keep screen presets centered and settings on the right. Move presets to Settings on small screens.
- Top and left scales measure CSS pixels. Tick clicks, drags, keyboard steps and presets share a responsive iframe. Resize directly during a drag, animate the entire surface between presets and checkpoint each drag once. Keep the frame mounted through all tool changes. Selectors and captures use the active document; only highlights and menus convert to editor coordinates.
- Select (V) targets components and right-click reveals actions. Browse (H) passes touches, clicks and typing through to the site. Draw (D) annotates the active viewport. Group these tools beside the prompt, Chat and Preview. Reveal history and artifacts above it. Move the agent pointer between real targets only.
- The inspector overlays the app. Keep the dock centered until it would collide, then translate it without rewrapping. Crossfade inspector pages within fixed bounds. Respect reduced motion.
- Hover Preview for the saved page. Click to stay. Escape returns to the same workspace and draft. P previews current edits. Touch users can tap directly.
- Use Katagami Round, graphite controls, blue focus and text or icons for status. Respect reduced motion. Check toolbar reachability, hover dismissal, keyboard and touch at desktop, tablet and phone sizes.
