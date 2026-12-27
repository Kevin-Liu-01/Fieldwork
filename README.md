# <img src="assets/favicon.svg" width="36" height="36" align="absmiddle" alt="IDE monogram"> Fieldwork

A visual editor for running websites. Select an element to edit its HTML and CSS live. Styles and Code share one draft, so you can refine a change and save from either view. Locally, draw directly on the page and send the selection, sketch and instructions to Codex or Claude Code.

[Try Fieldwork](https://fieldwork.kevinliu.studio/) · [How it works](https://fieldwork.kevinliu.studio/about/) · [Run locally](#run-locally) · [Vite setup](#add-to-a-vite-project) · [Text guide](https://fieldwork.kevinliu.studio/llms-full.txt)

[![Fieldwork showing the Explore trail button’s HTML and CSS alongside the Altura trail guide](docs/playground.jpg)](https://fieldwork.kevinliu.studio/)

## Try it in a minute

1. Open [the Altura demo](https://fieldwork.kevinliu.studio/). On a phone, tap **Explore trail** to select it. On desktop it starts selected.
2. In **Styles**, expand the stylesheet name and drag **Radius**. The preview and CSS change together.
3. Switch to **Code**. Replace `Explore trail` with `Plan a hike` in the HTML pane, then change `border-radius` in the CSS pane. Watch the button update as you type. Choose **Save both** to keep both changes.
4. Choose **Browse** to follow links and use the trail search. **Select** returns to editing.
5. Open **Versions** beside the logo. Click [V1 · Trail grid](https://fieldwork.kevinliu.studio/?version=78816b4), [V2 · Compact rows](https://fieldwork.kevinliu.studio/?version=258f260) or [V3 · Seceda Ridge](https://fieldwork.kevinliu.studio/?version=e2f6230) to edit that version. Fieldwork focuses the mobile trail list. Use **View process** to see each submitted prompt, annotated canvas, Codex reply and saved source. **Compare** still shows the captured screenshots.

**Replay a change:** [Add search](https://fieldwork.kevinliu.studio/?replay=78816b4) · [Turn the grid into rows](https://fieldwork.kevinliu.studio/?replay=258f260) · [Refine the trail details](https://fieldwork.kevinliu.studio/?replay=e2f6230). In **Versions → Replay**, pause, scrub or change speed, then choose **Edit on canvas** to open the version. These are recordings of new Codex runs recreating the three milestones, not the original development sessions. A browser test drew each arrow and submitted the prompts through Fieldwork. The demo runs Altura in a separate 390 × 844 page. The build compiles reviewed JavaScript changes and CSS declarations into steps keyed to the recorded editor stream. During playback the browser applies those steps to the live page, skipping idle gaps longer than 420 ms. Pause to try the controls. Scrubbing resets interactions to the recorded state. Screenshots are for version comparisons, not playback.

**Altura is the sample trail guide.** The hosted playground edits rendered HTML and `guide.css` without an account, filesystem access or a live agent. Save and reset apply only to the current revision in this browser. Switching preserves drafts in memory. **Save version** makes an editable session copy; copies and inactive drafts disappear on reload. Sketches download as PNGs. Trail data is illustrative.

[fieldwork.kevinliu.app](https://fieldwork.kevinliu.app/) and [fieldwork.kevinliu.design](https://fieldwork.kevinliu.design/) redirect to the canonical playground.

## Run locally

Use Node.js 22.12+ or 24 and npm.

```sh
git clone https://github.com/Kevin-Liu-01/fieldwork.git
cd fieldwork
npm ci
npm run build
npm ci --prefix examples/vite-app
npm run example
```

Open the URL Vite prints, normally [127.0.0.1:5173](http://127.0.0.1:5173/). The plugin starts a local daemon on port 9876. The example uses the files under [examples/vite-app](examples/vite-app), so **Save writes to disk**. Use a clean checkout or take a snapshot before experimenting.

## Add to a Vite project

After building this checkout, install it from the app you want to edit:

```sh
npm install -D /absolute/path/to/fieldwork
```

Add the plugin alongside your existing plugins. Replace the example paths with files relative to your Vite root.

```ts
import { defineConfig } from 'vite';
import { fieldwork } from '@kevinliu/fieldwork/vite';

export default defineConfig({
  plugins: [
    fieldwork({
      agentProvider: 'none',
      liveStylesheets: ['src/app.css'],
      liveSources: ['index.html', 'src/main.ts'],
    }),
  ],
});
```

Start your usual Vite development server. The overlay runs during development only. The [example config](examples/vite-app/vite.config.js) shows the Codex setup and `liveSources: 'auto'`, which follows client imports from the project's HTML entry.

**Trust boundary:** Only enable editing for a trusted local app. Scripts on its allowed origin can read and write approved frontend files (64 KB per file). List only browser-safe sources. The file list limits the editor and fast writers, not the actions a local coding agent can take.

## React and Next.js replay

**React + Vite:** Set `liveSources: 'auto'` on a trusted small app, or list the entry and all its local client imports. Use a standard `<script type="module" src="/src/main.tsx">` entry. Fieldwork replays the archived JSX or TSX with a bundled React runtime. Pause to click a button or type, then rewind to remount the earlier revision.

**Next.js App Router:** Start Next in development mode. From the app root, run Fieldwork in a separate terminal with the exact browser origin:

```sh
npx fieldwork --origin http://localhost:3000 --agent codex --sources auto
```

Once per app, import `Script` from `next/script` in your root layout and include this inside `<body>`:

```tsx
{process.env.NODE_ENV === 'development' && (
  <Script src="http://127.0.0.1:9876/overlay.js" />
)}
```

No per-component registration is needed. Fieldwork reads Next’s development client manifests (Webpack or Turbopack), matches uniquely named `'use client'` exports to mounted React components, and records their public plain-data props in a copy of the page. It leaves your live markup alone. The server-rendered layout stays in place while the archived client code runs inside the sandbox.

Use `--sources auto` only on a trusted app: it enables editing discovered client entries and relative frontend imports, up to 32 files. Keep secrets out of client files and props. For a narrower allowlist use e.g. `--sources app/Picker.tsx,app/controls.ts`. Existing `data-fieldwork-component` and `data-fieldwork-props` wrappers still work.

Discovery depends on Next’s development manifests and React metadata. Ambiguous names, unsupported props or missing imports can fall back to captured HTML and CSS. Replay supports relative imports, React 18, React DOM and the automatic JSX runtime. It doesn’t start a Next server or provide router context, server actions, custom aliases, third-party packages or live API calls. See the [tested fixtures](scripts/test-framework-replay.mjs).

## Edit a page

| View | What follows the selection |
| --- | --- |
| Styles | Color, contrast, typography, spacing, radius, element checks, matching rules, inherited properties and computed values. |
| Code | Edit the selected element’s HTML and CSS live or open a local source file. |
| Ideas | Reference suggestions based on the kind of element. Pin references for a local agent request. |
| Tokens | CSS variable references and matching project values. **All tokens** opens the full project palette. |

**Pick element** temporarily clears the panel out of the way. Click to select, double-click to open Styles, or right-click for contextual actions. Shift-right-click keeps the browser menu. Clear the selection to see page colors and typography. Project settings contains the page audit and design brief.

**HTML** edits the running element, including markup generated by JavaScript. Clear the selection to edit the page body. Keep the outer tag and ID in place; select the parent to replace a child. The preview keeps the last valid edit while you finish typing. Scripts and inline event handlers are blocked.

### What Save means

- **Styles** changes the CSS file shown above the controls. Expand its name to watch the rule. **Code** opens the formatted selection without rewriting the file. Use **Format** to format the visible code explicitly.
- A shared rule can match many elements. Visual edits create a targeted override in the active rule's context. Use **Full file** to edit the shared class directly. Markup and script edits affect the actual block and may affect multiple instances.
- **Original** and **Reset** in Styles apply to the selected rule. **Save** writes the entire active file, including pending changes to other elements. Undo in a text field belongs to that field; workspace undo does not roll back disk writes.
- **Save HTML** or **⌘/Ctrl-S** in the HTML pane saves the selected block. A filename in the header means Fieldwork can write that source. **Browser** means a local override (including the public demo). **Preview only** means no safe source match; edit the corresponding file directly.
- **React and Next.js:** Select an element in a development app with enabled `.jsx` or `.tsx` files. Change static text, nested markup, classes, literal styles or attributes in **HTML**. The canvas previews immediately. Open the matching component below to see the pending JSX. Save writes that element, preserving event handlers and unchanged expressions. The selected JSX source also previews literal markup changes while you type. Code and logic run through the development server after Save.
- **Edit one card:** For a list such as `trails.map(t => <Card key={t.id} title={t.name} />)`, select the card’s heading and change its text in **HTML**. The canvas previews just that heading. Check the record path (for example, `trails[ridge].name`) and filename before saving. Fieldwork follows direct props, destructuring, aliases and relative imports to a local string or number. It uses the stable key, not the displayed order or title.
- **Shared vs. computed:** Editing static JSX changes the shared component on save. Keep record changes separate from template edits. For remote data, [check automatic API tracing](#edit-an-api-backed-card). Unknown or ambiguous bindings, index keys and arbitrary computations do not get a record writer. Next.js auto-discovery covers Client Components and their enabled client imports, not arbitrary server files.
- The bottom **Save both** button saves pending source and HTML edits. Full project files still update through Vite on save; optional script/markup auto-save waits 400 ms. Apps without a hot boundary may reload.
- With no writable stylesheet, local CSS is preview-only. If another editor changes a file before you save, copy your draft and review the on-disk version before retrying.

### Edit an API-backed card

Select a heading in a keyed list and open **Code → HTML**. Edit its text and check the destination, e.g. `trails[second].name → "North pass"`. The canvas previews locally. **Save record** or **⌘/Ctrl-S** in the HTML pane calls your app's writer once, with just the changed fields, original ID and revision. The shared component stays untouched. A rejected save leaves the draft open. After a conflict, copy the draft and reload before retrying.

**Next.js Server Components.** With the local development overlay and `--sources auto`, select a card’s text and look for **Server Action · name**. No client component, API route or Fieldwork binding is needed. The [example page](scripts/fixtures/records/server/page.tsx) queries SQLite and the [existing action](scripts/fixtures/records/server/actions.ts) saves one field, checks the revision and revalidates the page.

The daemon reads the matching static App Router page and a named inline or locally imported `'use server'` action. It returns field mappings, not server source. Fieldwork invokes the action attached to the hydrated form only on Save. It reads the page before and after the action to verify the ID, revision and saved text. If verification fails, check the current database value before retrying. Use a development database: this is a real write outside Git.

Supported: a direct SQLite or ORM list query, a keyed map in the page, one text label and one form per card with hidden ID and revision fields plus a text/number input. The action must take FormData and perform a matching single-field update with an atomic revision increment. Ambiguous forms, dynamic routes, arbitrary action signatures, transformed fields and read-only lists are not automatically writable. Discovery depends on React development metadata. The hosted demo and version replay never invoke these actions.

**Next.js API tracing.** With the normal local overlay and `--sources auto`, no API registration is required for supported App Router lists. The [example client](scripts/fixtures/records/automatic.tsx) uses only React. Fieldwork follows the selected expression through props to a keyed map, then follows the list's `useState` setter to a direct JSON `fetch('/api/…')`. The local daemon parses the corresponding `app/api` or `src/app/api` handler as text. It doesn't run it or expose the server file in Code.

Look for **PATCH /api/…** in Code. Automatic saves require a loopback app, an unambiguous React development state array and a same-route GET and PATCH. Supported shapes are a JSON array and a single-field, revision-checked update returning the saved row, using a parameterized SQLite UPDATE … RETURNING * or a direct ORM findMany/update pair with a version increment. Before writing, Fieldwork checks the source and fetches the current row. It verifies the PATCH response against a second GET and updates the app's state. A stale row or an unconfirmed response leaves the draft open. These are real API writes; use a development database.

Dynamic URLs, external services, separate item routes, unsupported queries, ambiguous data, custom authentication headers and computed fields aren't inferred. Fieldwork doesn't create a missing API or guess a PATCH from a GET. Use the optional binding below when your app needs its own logic.

**Optional adapter.** In a trusted development app, attach one ref to the **direct parent** of the keyed cards. Pass the rows that back the list, including any filters or sorting. This works with fetched rows or server data passed into a React Client Component. Use your existing API client or server action in `update`:

```tsx
import {recordSource} from '@kevinliu/fieldwork/records';

// Inside a client component with rows and setRows:
const bind = recordSource({
  name: 'trails', rows, key: 'id', version: 'revision', fields: ['name'],
  async update({id, version, changes}) {
    const saved = await api.updateTrail(id, changes, {ifVersion: version});
    setRows(list => list.map(row => row.id === id ? saved : row));
    return saved;
  }
});
return <section ref={process.env.NODE_ENV === 'development' ? bind : null}>
  {rows.map(row => <Card key={row.id} title={row.name} />)}
</section>;
```

Use a unique string or numeric key and a revision that changes on every write. Only direct string/number fields in `fields` can be patched. Return the committed row and refresh the app's state or query cache. Fieldwork verifies the response ID, new revision and edited values. Explicit bindings take priority over automatic discovery. The adapter is for Client Components; it does not handle nested keys or formatted expressions.

**The ref is not authorization.** Authenticate on the server, check access to the row, validate the allowed fields and compare the revision atomically with the write. Reject stale requests (e.g. 409). Keep database credentials server-side. Use a development database; saving a record is a real mutation outside Git and version replay. Neither replay nor the public playground connects to this writer.

See the [client](scripts/fixtures/records/app/page.tsx) and [test-only SQLite route](scripts/fixtures/records/app/api/trails/route.js) for the complete flow. Run `npm run test:records` after building to try it in a disposable Next.js app.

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

**Local recordings.** Draw and submit a change, send a prompt, or save a change in Styles or Code. Choose **Versions → Save version → Versions → Replay**. New local recordings keep the rendered page, viewport, scroll position, submitted strokes, prompts, responses and available source deltas on one timeline. Replay caps idle gaps at 420 ms without changing the timestamps on disk. Pause, scrub, rewind, or switch between editor and raw Codex output. Manual edits replay at save, not keystroke by keystroke. Replaying doesn't call an agent or write to your project.

The canvas renders recorded HTML and CSS, including completed declarations from in-progress drafts. To replay code, enable the relevant frontend files with `liveSources` / `liveStylesheets`. For self-contained JS and TS module graphs, the daemon bundles archived revisions in memory and runs them in an isolated iframe. A matching complete script can run before the save marker; incomplete drafts never run as scripts. Pause to try the controls.

Projects with external dependencies, unsupported modules or server state use captured DOM updates, not a running copy of their backend. The IDE samples rendered changes during a turn. Remote styles, shadow roots, embedded frames, canvas pixels and some transient states may be missing. Images and fonts can depend on the local dev server. Older screenshot-only recordings still play as snapshots. An unchanged version shows a still.

The project daemon collects events in memory between saves. Saved recordings survive restarts. Clearing chat, restoring a version or stopping the daemon discards pending events; deleting a version deletes its recording. Canceled sketches and unsent prompt drafts are not logged. The journal is capped at 100,000 events or 48 MiB per version (32 MiB for page captures); over-limit recordings are marked partial. Page text, CSS, approved frontend source and comparison screenshots can contain sensitive data. Keep recordings private and only replay trusted projects. The demo build reads only reviewed fixtures under `demo/`, never your `.design-ide/` folder.

| Local path | Purpose |
| --- | --- |
| [design-ide.config.json](examples/vite-app/design-ide.config.json) | Project tokens, presets and audit rules. Token edits persist separately from stylesheet saves. |
| `.design-ide/session.json` and `brief.json` | Conversation and design brief |
| `.design-ide/versions.json`, `versions/`, `drawings/`, `workspaces/` | Receipts, screenshots, annotations and captured source |
| `.design-ide/recordings/<version>.json` | Local event stream, approved source, DOM, styles and comparison image reference |
| `DESIGN.md` | Promoting an approved version updates its managed design section. |

The configuration filename and state directory retain their original Design IDE names. Keep `.design-ide/` out of source control. It can contain private screenshots, source and prompts.

## Troubleshooting

- **No overlay:** Check the Vite terminal for the daemon URL. If port 9876 belongs to another project, set a different plugin `port` and restart. A production build of your host app intentionally omits the IDE.
- **Save disabled:** Select an element, check the stylesheet name, and verify the file is listed in your configuration. Resolve any syntax errors or unsaved non-CSS draft first. The preview can keep the last valid CSS while you type.
- **No matching source:** Open the project file picker. Generated DOM, runtime styles, cross-origin stylesheets and source maps may not resolve to the original component. Use Computed to inspect what the browser actually rendered.
- **Not using Vite:** Run `npx fieldwork --root . --agent codex --origin http://127.0.0.1:3000` and include `<script src="http://127.0.0.1:9876/overlay.js" defer></script>` only in development. Substitute your exact app origin. Pass `--sources` to opt specific frontend files into the editor and replay.

## Development

| Command | Purpose |
| --- | --- |
| `npm run check` | Type-check, run unit/integration tests and rebuild the tracked distribution |
| `npm run test:sync` | Run Chrome against a temporary Vite fixture. Checks both editing directions, sibling isolation, save, reload and conflicts. Run after building; uses ports 15893 and 19076. |
| `npm run test:html -- [url]` | Exercise live HTML edits, saves, undo, validation, responsive switching and version captures in Chrome. Defaults to the public playground with fresh browser storage. |
| `npm run test:recording` | Opt-in test with **two real Codex requests** (uses your CLI login and quota). After building, run against an isolated Vite fixture with Chrome on ports 15894 and 19078. |
| `npm run test:live-replay` | Opt-in **real Codex** multi-file replay test on ports 15897 and 19081. Checks archived JS via a TypeScript entry, HTML, CSS, isolated interactions after changing the checkout, and rewind. |
| `npm run test:jsx` | Real React/Vite JSX and Next.js App Router TSX in Chrome. Checks live preview, exact saves, stateful interactions, stale writes, isolated keyed card edits and fresh loads. Use `TURBO=1 npm run test:jsx -- next` for Turbopack. No agent needed. |
| `npm run test:records -- --server` | Real Next.js Server Component + SQLite, with no API route or client binding. Tests two saves, rejection, stale data, sibling isolation, reload and restart. |
| `npm run test:records` | Next.js App Router + SQLite in Chrome (Node 22.13+ with built-in SQLite, ports 15904 and 19087). Tests automatic tracing without a record adapter, persistence on disk, a false success, a concurrent edit, reload and a fresh browser context after restarting Next. Add `-- --manual` for the optional adapter. |
| `npm run test:frameworks` | Opt-in **two real Codex requests** after building. Runs React/Vite and Next.js App Router (Webpack, no manual registration) in Chrome on ports 15902–15903 and 19085–19086. Tests pre-save clicks, rewind and changed working copies. |
| `TURBO=1 node scripts/test-framework-replay.mjs next` | One real Codex request using Next.js with Turbopack. Reports time to first draft, disk write, visible change and completion. |
| `npm run build:demo` | Build the browser-only playground in `demo-dist/`. Serve this directory over HTTP. |
| `node scripts/test-playground.mjs [base-url]` | Check metadata, guides, social cards, search, mobile layouts, replays, drafts and version comparison in Chrome. Defaults to production. |
| `node scripts/record-altura.mjs N [previous-run-dir]` | Opt-in: after building, run 1, 2 and 3 in order with Chrome and a full Git checkout. Pass the previous printed directory to runs 2 and 3. Sends five real Codex requests in total on ports 15895 and 19079. Review the results; runs vary. |
| `node scripts/export-altura.mjs dir1 dir2 dir3` | Regenerate public Altura fixtures from those three reviewed runs using `cwebp`. Review the exported text, source and images before publishing. |
| `node scripts/build-social.mjs` | Render the [Open Graph card](assets/open-graph.jpg), [GitHub preview](assets/github-social-preview.jpg), favicons and touch icon from the [IDE monogram](assets/fieldwork-mark.svg). |
| `npm run build:overlay` | Rebundle the local editor after a full build |

The [Vite plugin](src/vite-plugin.ts) connects the [overlay](src/overlay/DesignIDEPanel.tsx) to the [local daemon](src/daemon.ts). The [source editor](src/overlay/sourceEditor.ts) owns the shared draft. [Selection edits](src/overlay/cssDraft.ts) operate on parsed rule ranges. The [hosted playground](demo/playground.tsx) replaces disk access with browser storage.

The sample uses Instrument Serif and illustrative trail data. The Seceda photo in the preview is by [Giuseppe Mondì](https://unsplash.com/photos/hBqNu0-gMbg). The overlay uses Katagami Round and locally bundled agent marks from [Lobe Icons](scripts/lobe-icons.LICENSE).

Fieldwork is made by [Kevin Liu](https://www.kevinliu.studio/). [MIT license](LICENSE) · [Report an issue](https://github.com/Kevin-Liu-01/fieldwork/issues).
