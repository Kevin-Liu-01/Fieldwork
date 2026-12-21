# ![Design IDE](docs/design-ide.svg)

Draw on your running website, select a real element, or describe a change in the dock. Design IDE connects the page to your coding agent so you can watch edits land, compare versions, and keep the source in your project.

## What ships

- **Drafting canvas:** Select (V) targets components, including form fields. Browse (H) lets you use the website while the tools stay visible. Draw (D) annotates the active page. Right-click for more actions. Shift-right-click keeps the browser menu.
- **Rulers:** click a tick or drag horizontally on the top scale for width or vertically on the left scale for height. Arrow keys step by 1 px, Shift by 10. Keep editing at any size. Reset the canvas with the dimensions button, or select Desktop.
- **Versions:** use the version button beside the project to save a snapshot or browse with the arrow keys. Selecting a version does not restore files.
- **Conversation:** open Chat beside the prompt for the transcript, drawings, file changes, and references.
- **Vision Constructor:** a persistent objective, audience, product tension, forbidden-cliché list, fixture set, and acceptance criteria that can be locked before implementation.
- **DOM inspector:** select the exact rendered element, generate a stable selector, audit its computed styles, and route relevant component sources.
- **Page audit:** design-token, color, spacing, typography, radius, shadow, and motion findings with health and coverage metrics.
- **Configured coding agent:** Codex by default, with Claude Code as an alternative; visual context is opt-in per message.
- **Persistent thread:** conversation history and message-level artifact receipts survive reloads under `.design-ide/session.json`.
- **Annotations:** draw directly over the application, attach a precise instruction, save it, or send it to the agent.
- **Iteration history:** capture screenshot, source, audit, DOM, drawing, brief, and thread receipts; compare, revise, approve/reject, promote, delete, or restore.
- **Design Board:** first-class evaluation fixtures plus a routed component-library shelf.
- **Live tokens:** preview project tokens as CSS variables and persist changes to `design-ide.config.json`.
- **Command surface:** Command/Ctrl+K routes every major action.
- **Reversible workspace:** Command/Ctrl+Z and redo shortcuts restore IDE changes, while Draw mode keeps independent stroke history and focused text fields retain native editing undo.

The IDE bundles [Katagami Round](https://katagami.kevinliu.studio/download) locally. The website keeps its own fonts.

## Quick start

```bash
npm install @kevinliu/design-ide
```

Add the Vite plugin:

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import { designIDE } from '@kevinliu/design-ide/vite';

export default defineConfig({
  plugins: [
    designIDE({
      agentProvider: 'codex'
    })
  ]
});
```

Start the app normally. Design IDE appears only during `vite serve`; production builds are untouched.

For a non-Vite application, run the daemon and add its development-only script:

```bash
npx design-ide --root . --agent codex --origin http://127.0.0.1:3000
```

```html
<script src="http://127.0.0.1:9876/overlay.js" defer></script>
```

`--origin` is the exact browser origin allowed to connect to this project daemon. It prevents another localhost application from issuing agent, capture, restore, or promotion commands.

## Coding agents

Codex is the default:

```bash
npx design-ide --agent codex
npx design-ide --agent codex --model gpt-5.3-codex
```

Claude Code is supported through the same adapter contract:

```bash
npx design-ide --agent claude
```

Disable agent execution while retaining audit, board, token, annotation, and version surfaces:

```bash
npx design-ide --agent none
```

The daemon checks whether the selected CLI is available and reports readiness in the studio. It does not copy credentials into the project. Codex runs at low reasoning effort for interactive edits, including resumed turns. Set `designIDE({ codexReasoningEffort: 'inherit' })` to use your CLI default, or choose `medium` or `high`. The Altura example uses `gpt-6-luna`; set `DESIGN_IDE_MODEL` when launching the example to override it. Other projects keep their configured model.

For a persistent Codex connection with streamed replies and file activity, use a Codex CLI with app-server support and set `liveStylesheets: []` in the Vite plugin. Omit both `liveStylesheets` and `liveSources` to keep the CLI execution path.

To also allow quick CSS edits, list project-relative stylesheets explicitly, e.g. `designIDE({ agentProvider: 'codex', liveStylesheets: ['guide.css'] })`. For a single ID target with one matching source rule, Codex can return up to six style values in order. Try “Give this button a deep navy background, white text, 14px corners and a soft shadow.” The submitting page renders each complete, validated value while Codex works. Design IDE checks the original file, saves the complete patch atomically, drops the live preview and checks the visible result. An available root font is also supported. Other edits use source streaming if enabled, or the full agent. These file lists limit the quick writers, not the full agent’s usual workspace access.

### Design workflow

- **Preview:** hover for the original, move away to return, or click to keep previewing. **P** previews edits. Switch between Original and Edits when drafts exist. Press **Esc** to return. Neither action undoes a source edit.
- Settings opens page colors, typography, tokens and the brief. In the dock, the agent menu selects Edit or Explore when available. Codex and Claude Code logos come from [Lobe Icons](https://github.com/lobehub/lobe-icons), bundled locally.

- **Chat** defaults to Edit. Explore opens a separate read-only Codex thread for questions and research. Web references appear as links with a Pin action; no external page is embedded. Pin up to four for your next edit, or remove them in the composer. Pins stay attached until removed or reloaded.
- **Inspect** targets a real element. Draw an arrow for a more direct request; the marked element stays selected for follow-ups. The mic in chat and drawing uses browser speech recognition if supported. Your browser may use a speech service. Review or type over the transcript before sending.
- **Ideas** searches the project's reference catalog. Pin a reference to chat or star it for the brief. **History** compares and restores saved versions. Use the command menu for the design brief, page styles, audits and tokens.

## Configuration

`design-ide.config.json` is the durable design-system surface:

```json
{
  "name": "My product",
  "version": "1.0.0",
  "tokens": {
    "color.accent": {
      "name": "color.accent",
      "value": "#ef4f32",
      "category": "color",
      "tier": "semantic"
    },
    "space.8": {
      "name": "space.8",
      "value": "8px",
      "category": "space",
      "tier": "primitive"
    }
  },
  "presets": {},
  "enforceRules": {
    "banHardcodedColors": true,
    "banArbitrarySpacing": true,
    "banRandomZIndex": true,
    "requireTokenDocumentation": false
  }
}
```

The Tokens surface writes here immediately. The **Promote** action writes the approved brief, acceptance criteria, evidence pointer, and current tokens into a managed section of the project’s canonical `DESIGN.md` without replacing surrounding documentation.

## Reversible iterations

Capturing an iteration writes:

```text
.design-ide/
├── session.json
├── brief.json
├── versions.json
├── versions/
│   └── v<timestamp>.png
├── drawings/
│   └── draw-<timestamp>.png
└── workspaces/
    └── v<timestamp>/
```

Workspace snapshots exclude `.git`, `.design-ide`, `node_modules`, `dist`, `.next`, `coverage`, and `.turbo`. Restore requires explicit confirmation and creates a rescue snapshot before replacing captured files. Files created after the captured iteration are left intact, making restore conservative rather than destructive.

`.design-ide/` should remain gitignored. `design-ide.config.json` may be committed when it is the project’s intended configuration.

## Component and fixture routing

The Design Board has two source classes:

- **Fixtures** are user-selected examples with a stated reason and an observable quality or workflow requirement.
- **Libraries** are implementation candidates ranked by role and tier.

An X post is not considered integrated simply because its URL appears in the board. Its useful pattern must influence a workflow, evaluation, implementation decision, or approval artifact.

## Package API

```ts
import {
  DesignSystemEvaluator,
  DESIGN_FIXTURES,
  CodexAdapter,
  ClaudeCodeAdapter,
  startDaemon,
  parseDesignSystemMarkdown
} from '@kevinliu/design-ide';
```

Vite plugin options:

```ts
designIDE({
  enabled: true,
  port: 9876,
  agentProvider: 'codex',
  codexBinary: 'codex',
  codexModel: undefined,
  claudeBinary: 'claude',
  designSystem: undefined,
  skipPermissions: false
});
```

`skipPermissions` expands the selected agent’s authority and should only be used inside an externally isolated environment.

## Development

```bash
npm install
npm run check
npm run example
```

Open [Altura](http://127.0.0.1:5173), the example trail guide. The route statistics are illustrative.

### Streaming real source edits

Use the **Edit** field at the bottom of the page. Try “Add a route search field and filter the results as I type.” Open the conversation for the files changed. **Saved** means the daemon has replaced a file on disk; it is not a browser-only preview or a test result.

Use `designIDE({ liveSources: 'auto' })` on a trusted Vite project with a root `index.html` to include the page, its local scripts, stylesheets and client imports. No component catalog, JSON presets or DOM bindings are needed. For a narrower working set, list the files explicitly instead:

```js
designIDE({
  agentProvider: 'codex',
  liveSources: ['index.html', 'src/App.tsx', 'src/styles.css']
})
```

- Use paths relative to the Vite root. The streaming path accepts HTML, CSS, JS, JSX, TS and TSX (up to 16 files and 38,000 characters combined). Use a small working set, not an entire repository. The source is sent to Codex; only include trusted client code without secrets.
- A tool-free Codex turn generates incremental edits against numbered original lines. The daemon checks syntax, verifies the file hasn't changed, atomically replaces it and confirms the write. **Stop** keeps completed writes. Syntax checks do not guarantee behavior. Generated JavaScript runs in the local site like any code you edit.
- Vite handles normal hot updates. For script-free HTML with an explicit body the plugin can also update the page in place as new controls, styles and scripts arrive. Existing script changes, unsupported page structures or missing HMR boundaries can require a reload.
- For out-of-scope edits, the regular coding agent can read the project, create files or finish partially applied work. The full agent is **not** restricted by `liveSources`. Explore remains read-only. First-save and completion times depend on the model and request.

For a multi-file test, find a reference in **Explore**, pin it, switch to **Edit**, and ask for a hero change that includes an interaction. Altura accepts updates to the markup inside `#guide` and the code in `guide.js` without navigating. Keep the mount function scoped to its supplied root and register global listeners with its abort signal. Vite updates `guide.css` separately. If a partial update cannot mount, the demo keeps the last working page until the matching files arrive.

The agent pointer follows the selection or the updated part of the page. A host app can retarget it after rendering by dispatching `window.dispatchEvent(new CustomEvent('design-ide:render', { detail: element }))` with the updated DOM element. Other apps still need their own hot-update support. Changes to the bootstrap, build configuration, or dependencies may require a reload.

Press **D**, draw a box around “Explore trail” or point at it with an arrow, and add a note like “Make this a white button with dark green text.” Press **⌘/Ctrl+Enter** or **Implement** to request a source edit. The daemon saves the sketch and attaches it to full Codex requests alongside the viewport, marked targets and brief. Quick CSS edits skip image processing by the model. The disk icon saves without running an agent. The tray shows live activity and the result; open Chat for the full sketch and response.

For one target, try “Change this button background to #87eac1” or “Set the font size to 24px”. A **Preview** label indicates a temporary browser style, not a saved change. This also works in chat with visual context for selected elements or a main font already available on the page. Matching CSS rules help the agent locate the source. The preview clears on completion, error, disconnection or stop; stopping does not undo file edits already made by the agent. Ambiguous or multi-target changes go directly to the agent.

Demo photos from Unsplash: [Giuseppe Mondì](https://unsplash.com/photos/hBqNu0-gMbg), [kai muro](https://unsplash.com/photos/rE0PPBEr1n8), [Massimiliano Morosinotto](https://unsplash.com/photos/61oIlQD56DU), and [Guillaume Briard](https://unsplash.com/photos/Lo98seJM71o).

## Architecture

```text
running app
  └─ injected React studio
       ├─ DOM picker + design evaluator
       ├─ annotations + screenshot capture
       ├─ Design Board + token controls
       └─ typed WebSocket protocol
            └─ local Hono daemon
                 ├─ configured coding-agent adapter
                 ├─ session + design config
                 └─ screenshots + conservative source snapshots
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) and [DESIGN.md](./DESIGN.md).

The audited requirement matrix is in [WHITEBOARD-COVERAGE.md](./WHITEBOARD-COVERAGE.md).

## Current boundary

Design IDE currently injects through Vite or a manual development script. Arbitrary remote-page/browser-extension attachment, user-uploaded board media, perceptual diff overlays, source-map-to-component navigation, backend adapters beyond local Codex/Claude, and shared/team history remain explicit follow-on work.
