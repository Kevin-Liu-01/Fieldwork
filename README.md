# ![Design IDE](docs/design-ide.svg)

Edit a running website by clicking the thing you want to change. **Styles and Code edit the same CSS draft.** Drag a slider, see the declaration change, refine it in the editor, and save from either panel.

[Open the playground](https://ide.kevinliu.studio/) · [Run locally](#run-locally) · [Add to a Vite project](#add-to-a-vite-project) · [Troubleshooting](#troubleshooting)

[![Design IDE with the Explore trail button selected and its CSS visible alongside the Altura trail guide](docs/playground.jpg)](https://ide.kevinliu.studio/)

## Try it in a minute

1. Open [Altura](https://ide.kevinliu.studio/). On a phone, tap **Explore trail** to select it. On desktop it starts selected.
2. In **Styles**, expand the stylesheet name and drag **Radius**. The preview and CSS change together.
3. Switch to **Code** and edit `border-radius`. Go back to **Styles** to see the new value. Use **Original** to compare and **Save** to keep the change.
4. Choose **Browse** to follow links and use the trail search. **Select** returns to editing.

The playground also runs at [ide.kevinliu.app](https://ide.kevinliu.app/) and [ide.kevinliu.design](https://ide.kevinliu.design/). Each origin stores its own CSS in your browser. The reset arrow clears that copy. Screenshots last for the session; sketches download as PNGs. No account, project access or AI connection is needed. Trail data is illustrative.

## Run locally

This is the **Design IDE** branch of [Fieldwork](https://github.com/Kevin-Liu-01/fieldwork). The default branch may have a different interface and package name. Use Node.js 22.12+ or 24 and npm.

```sh
git clone --branch codex/design-ide-responsive-canvas https://github.com/Kevin-Liu-01/fieldwork.git design-ide
cd design-ide
npm ci
npm run build
npm ci --prefix examples/vite-app
npm run example
```

Open the URL Vite prints, normally [127.0.0.1:5173](http://127.0.0.1:5173/). The plugin starts a local daemon on port 9876. The example uses the files under [examples/vite-app](examples/vite-app), so **Save writes to disk**. Use a clean checkout or take a snapshot before experimenting.

## Add to a Vite project

After building this checkout, install it from the app you want to edit:

```sh
npm install -D /absolute/path/to/design-ide
```

Add the plugin alongside your existing plugins. Replace the example paths with files relative to your Vite root.

```ts
import { defineConfig } from 'vite';
import { designIDE } from '@kevinliu/design-ide/vite';

export default defineConfig({
  plugins: [
    designIDE({
      agentProvider: 'none',
      liveStylesheets: ['src/app.css'],
      liveSources: ['index.html', 'src/main.ts'],
    }),
  ],
});
```

Start your usual Vite development server. The overlay runs during development only. The [example config](examples/vite-app/vite.config.js) shows the Codex setup and `liveSources: 'auto'`, which follows client imports from the project's HTML entry.

**Trust boundary:** Only enable editing for a trusted local app. Scripts on its allowed origin can read and write approved frontend files (64 KB per file). List only browser-safe sources. The file list limits the editor and fast writers, not the actions a local coding agent can take.

## Edit a page

| View | What follows the selection |
| --- | --- |
| Styles | Color, contrast, typography, spacing, radius, element checks, matching rules, inherited properties and computed values. |
| Code | Relevant CSS rules, markup or script blocks. Switch to **Full file** to change shared source. |
| Ideas | Reference suggestions based on the kind of element. Pin references for a local agent request. |
| Tokens | CSS variable references and matching project values. **All tokens** opens the full project palette. |

**Pick element** temporarily clears the panel out of the way. Click to select, double-click to open Styles, or right-click for contextual actions. Shift-right-click keeps the browser menu. Clear the selection to see page colors and typography. Project settings contains the page audit and design brief.

### What Save means

- **Styles** changes the CSS file shown above the controls. Expand its name to watch the rule. **Code** opens the formatted selection without rewriting the file. Use **Format** to format the visible code explicitly.
- A shared rule can match many elements. Visual edits create a targeted override in the active rule's context. Use **Full file** to edit the shared class directly. Markup and script edits affect the actual block and may affect multiple instances.
- **Original** and **Reset** in Styles apply to the selected rule. **Save** writes the entire active file, including pending changes to other elements. Undo in a text field belongs to that field; workspace undo does not roll back disk writes.
- CSS previews as you type. HTML and scripts update after saving through Vite. Optional script/markup auto-save waits 400 ms. Apps without a hot boundary may reload.
- With no writable stylesheet, local CSS is preview-only. If another editor changes a file before you save, copy your draft and review the on-disk version before retrying.

### Canvas and shortcuts

| Shortcut | Action |
| --- | --- |
| V / H / D | Select, browse, draw |
| P / Esc | Preview, return or dismiss |
| ⌘/Ctrl S | Save the stylesheet in Styles or the file in Code |
| ⌘/Ctrl Z · ⌘/Ctrl Shift Z · Ctrl Y | Undo or redo in the active editor, drawing or workspace |
| ⌘/Ctrl K | Commands |
| ⌘/Ctrl Enter | Implement an annotated request locally |

Drag the top and left rulers to set a viewport or use the device presets. Pinch, Ctrl-scroll or use the zoom controls to change magnification without changing the layout width. Scroll between drawing strokes and keep the marks you want to submit in view.

## Work with a local agent

Choose `agentProvider: 'codex'` or `'claude'` and install and authenticate the corresponding CLI. Use `'none'` for the visual and source editors alone. In the Altura example, set `DESIGN_IDE_MODEL` before starting Vite to override its model. Codex defaults to low reasoning effort for interactive changes; `codexReasoningEffort: 'inherit'` uses the CLI default.

Select an element or draw an arrow toward it, then ask for a concrete change. For example:

> Add a clear button inside the trail search. Hide it when the field is empty. Keep the mobile layout intact.

The local dock accepts a typed or dictated prompt. Review the included page context, selection and pins before sending. Browser dictation may use an external speech service. **Explore**, when available, is a separate read-only Codex thread. The drawing save button stores an annotation without sending an implementation request.

**Writing** shows an incoming draft when the adapter provides one. Complete edits update the page through the project's preview or reload path. Tools that report only a patch or a finished write show that revision instead. Click or scroll the editor to pause following; use **Resume** or **Jump to edit** to return. A manual draft takes priority. Stopping an agent does not undo completed writes.

### Versions, design tokens and project state

Open **Versions** beside the project name to capture a screenshot and workspace snapshot. **Version history** compares captures, filters by element and exposes approval, revision and restore actions. Restore asks for confirmation and takes a rescue snapshot. Files created after the original capture are left intact. Keep using Git for source history.

| Local path | Purpose |
| --- | --- |
| [design-ide.config.json](examples/vite-app/design-ide.config.json) | Project tokens, presets and audit rules. Token edits persist separately from stylesheet saves. |
| `.design-ide/session.json` and `brief.json` | Conversation and design brief |
| `.design-ide/versions.json`, `versions/`, `drawings/`, `workspaces/` | Receipts, screenshots, annotations and captured source |
| `DESIGN.md` | Promoting an approved version updates its managed design section. |

Keep `.design-ide/` out of source control. It can contain private screenshots, source and prompts.

## Troubleshooting

- **No overlay:** Check the Vite terminal for the daemon URL. If port 9876 belongs to another project, set a different plugin `port` and restart. A production build of your host app intentionally omits the IDE.
- **Save disabled:** Select an element, check the stylesheet name, and verify the file is listed in your configuration. Resolve any syntax errors or unsaved non-CSS draft first. The preview can keep the last valid CSS while you type.
- **No matching source:** Open the project file picker. Generated DOM, runtime styles, cross-origin stylesheets and source maps may not resolve to the original component. Use Computed to inspect what the browser actually rendered.
- **Not using Vite:** Run `npx design-ide --root . --agent codex --origin http://127.0.0.1:3000` and include `<script src="http://127.0.0.1:9876/overlay.js" defer></script>` only in development. Substitute your exact app origin. The standalone CLI does not opt files into the source editor.

## Development

| Command | Purpose |
| --- | --- |
| `npm run check` | Type-check, run unit/integration tests and rebuild the tracked distribution |
| `npm run test:sync` | Run Chrome against a temporary Vite fixture. Checks both editing directions, sibling isolation, save, reload and conflicts. Run after building; uses ports 15893 and 19076. |
| `npm run build:demo` | Build the browser-only playground in `demo-dist/`. Serve this directory over HTTP. |
| `npm run build:overlay` | Rebundle the local editor after a full build |

The [Vite plugin](src/vite-plugin.ts) connects the [overlay](src/overlay/DesignIDEPanel.tsx) to the [local daemon](src/daemon.ts). The [source editor](src/overlay/sourceEditor.ts) owns the shared draft. [Selection edits](src/overlay/cssDraft.ts) operate on parsed rule ranges. The [hosted playground](demo/playground.tsx) replaces disk access with browser storage.

The sample uses Instrument Serif and illustrative trail data. The overlay uses Katagami Round and locally bundled agent marks from [Lobe Icons](scripts/lobe-icons.LICENSE).
