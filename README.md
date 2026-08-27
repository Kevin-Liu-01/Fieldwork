<img src="assets/fieldwork-mark.svg" alt="Fieldwork mark" width="64" height="64" />

# Fieldwork

Fieldwork is a browser-native control dock for local coding agents. Install it in an app, start localhost normally, and a bounded panel appears on the right side of the running product. From there you can activate Codex, Claude Code, or both; choose their model and thinking level; describe a change; and watch the resulting source edits appear through the app's normal hot reload.

The running application remains the canvas. Fieldwork keeps the local-agent conversations, exact DOM, design-system findings, annotations, screenshots, and reversible source snapshots beside it instead of moving the work into a separate dashboard.

Runtime requirement: Node.js 20 or newer.

## What ships

- **Right-side local-agent dock:** a compact panel overlays localhost without resizing or reframing the host application.
- **Runtime agent switchboard:** Codex and Claude Code are detected from the machine, activated or deactivated in the UI, and configured with real CLI model and thinking-effort arguments.
- **Parallel persistent conversations:** one instruction can fan out to every active agent. Responses are streamed and labeled per provider while each CLI retains its own resumable session.
- **TheSVG brand system:** Codex and Claude Code identity marks come from `@thesvg/react`; general interaction controls use the existing interface icon set.
- **One clear workspace:** a single view selector exposes Conversation, Inspect, History, Overview, Brief, Library, and Tokens without detached rails or duplicate trays.
- **Persistent page actions:** Select, Draw, Capture, and Audit stay in one predictable row above every workspace.
- **Vision Constructor:** a persistent objective, audience, product tension, forbidden-cliché list, fixture set, and acceptance criteria that can be locked before implementation.
- **DOM inspector:** select the exact rendered element, generate a stable selector, audit its computed styles, and route relevant component sources.
- **Context prompts:** selecting a DOM element opens a compact prompt beside that element; finishing a drawn stroke opens the same prompt beside the marked area, with the correct visual context already attached.
- **Page audit:** design-token, color, spacing, typography, radius, shadow, and motion findings with health and coverage metrics.
- **Local coding agents:** Codex and Claude Code are both discoverable at runtime; no restart is required to switch or combine them.
- **Persistent thread:** conversation history and message-level artifact receipts survive reloads under `.fieldwork/session.json`.
- **Annotations:** draw directly over the application, attach a precise instruction, save it, or send it to the agent.
- **Iteration history:** capture screenshot, source, audit, DOM, drawing, brief, and thread receipts; compare, revise, approve/reject, promote, delete, or restore.
- **Design Board:** first-class evaluation fixtures plus a routed component-library shelf.
- **Capability loadouts:** Kevin-Wiki UI, motion, improvement, verification, and artifact skills/scripts are exposed as a searchable, provenance-backed registry; selected routes travel with the brief and agent prompt.
- **Live tokens:** preview project tokens as CSS variables and persist changes to `fieldwork.config.json`.
- **Reversible workspace:** Command/Ctrl+Z and redo shortcuts restore IDE changes, while Draw mode keeps independent stroke history and focused text fields retain native editing undo.

The implementation and framework bridges are TypeScript. The injected UI uses a host-independent system sans-serif stack.

## Quick start

```bash
npm install @kevinliu/fieldwork
npx fieldwork init
npx fieldwork doctor
```

`fieldwork init` detects Vite, Next.js, or a plain HTML app, creates a non-destructive `fieldwork.config.json`, and prints the one framework-specific mount step. `fieldwork doctor` verifies the project, configuration, local Codex and Claude Code CLIs, and any running daemon.

Add the Vite plugin:

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import { fieldwork } from '@kevinliu/fieldwork/vite';

export default defineConfig({
  plugins: [
    fieldwork()
  ]
});
```

Start the app normally. Fieldwork appears only during `vite serve`; production builds are untouched.

For a non-Vite application, attach the daemon and add its development-only script:

```bash
npx fieldwork attach --root . --origin http://127.0.0.1:3000
```

```html
<script src="http://127.0.0.1:9876/overlay.js" defer></script>
```

`--origin` is the exact browser origin allowed to connect to this project daemon. It prevents another localhost application from issuing agent, capture, restore, or promotion commands.

## Local coding agents

Start Fieldwork without an `--agent` flag to detect supported CLIs and restore the last switchboard settings from `.fieldwork/agents.json`:

```bash
npx fieldwork
```

The dock can then activate Codex, Claude Code, or both. Model and thinking controls are passed to the actual CLI invocation, and every provider keeps its own resumable session. A legacy startup preference is still supported:

```bash
npx fieldwork --agent codex --model gpt-5.6-terra
npx fieldwork --agent claude
```

Useful executable checks:

```bash
npx fieldwork status
npx fieldwork doctor --json
```

Disable agent execution while retaining audit, board, token, annotation, and version surfaces:

```bash
npx fieldwork --agent none
```

The daemon probes local CLI availability and reports it in the switchboard. It does not copy credentials into the project. Activating multiple agents is explicit because they may edit the same working tree concurrently.

## Configuration

`fieldwork.config.json` is the durable design-system surface:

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
  },
  "runtime": {
    "port": 9876,
    "origins": [
      "http://127.0.0.1:5173",
      "http://localhost:5173"
    ],
    "agent": "none"
  }
}
```

The optional `runtime` object supplies the CLI defaults. Agent activation, model, and thinking level selected in the dock remain in `.fieldwork/agents.json`, so switching providers never requires a server restart.

The Tokens surface writes here immediately. The **Promote** action writes the approved brief, acceptance criteria, evidence pointer, and current tokens into a managed section of the project’s canonical `DESIGN.md` without replacing surrounding documentation.

## Reversible iterations

Capturing an iteration writes:

```text
.fieldwork/
├── agents.json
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

Workspace snapshots exclude `.git`, `.fieldwork`, `node_modules`, `dist`, `.next`, `coverage`, and `.turbo`. Restore requires explicit confirmation and creates a rescue snapshot before replacing captured files. Files created after the captured iteration are left intact, making restore conservative rather than destructive.

`.fieldwork/` should remain gitignored. `fieldwork.config.json` may be committed when it is the project’s intended configuration. Existing `.design-ide/` state and `design-ide.config.json` are migrated or read as legacy inputs.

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
  FIELDWORK_CAPABILITIES,
  fieldwork,
  CodexAdapter,
  ClaudeCodeAdapter,
  startDaemon,
  parseDesignSystemMarkdown
} from '@kevinliu/fieldwork';
```

Vite plugin options:

```ts
fieldwork({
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

## Local testing

Install both the package and showcase dependencies, then build the overlay once:

```bash
npm install
npm --prefix examples/next-app install
npm run build
```

Choose the surface you want to exercise:

| Command | URL | Purpose |
| --- | --- | --- |
| `npm run example` | [127.0.0.1:5173](http://127.0.0.1:5173) | Minimal Vite specimen with Fieldwork attached automatically. |
| `npm run demo` | [127.0.0.1:3000](http://127.0.0.1:3000) | Next.js product showcase without the local overlay. |
| `npm run demo:fieldwork` | [127.0.0.1:3000](http://127.0.0.1:3000) | Next.js showcase plus the real Fieldwork overlay, daemon, and Codex adapter. |

For the main end-to-end test, run:

```bash
npm run demo:fieldwork
```

Then verify:

1. The five-stage GSAP/Lenis story pins and advances from Inspect through Preserve.
2. The Fieldwork dock mounts at the right edge and reports locally available Codex and Claude Code CLIs.
3. DOM selection ignores Fieldwork’s own chrome and returns a selector from the showcase.
4. Page Audit produces health and token-coverage findings.
5. Capability filters show 5 Build, 8 Motion, 5 Improve, 7 Verify, and 4 Artifact routes.
6. A captured iteration writes evidence under `examples/next-app/.fieldwork/`.
7. Agent activation, model, and thinking settings survive reloads through `.fieldwork/agents.json`.
8. The view selector reaches all seven workspaces; Command/Ctrl+Z restores a reversible workspace change.

Run the automated release gate separately:

```bash
npm run check
npm run demo:build
npm audit --omit=dev
npm --prefix examples/next-app audit --omit=dev
```

Stop a local test with `Ctrl+C`. The Vite specimen intentionally contains design-system violations so its inspector and audit surfaces have useful evidence.

## Product showcase

The deployable Next.js 16 showcase lives in `examples/next-app`. It renders the live capability registry, uses Lenis and GSAP ScrollTrigger for a pinned five-stage product film, and keeps Emil-style direction-aware entrances, stagger, crossfade, and rapid-reversal behavior bounded to interface state.

```bash
npm --prefix examples/next-app install
npm run demo
```

To run the showcase with the actual Fieldwork overlay and local Codex daemon attached:

```bash
npm run build
npm run demo:fieldwork
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). The site is deployment-ready from `examples/next-app`; its `vercel.json` selects the Next.js framework preset.

Next.js App Router projects can attach the development overlay from their root layout without maintaining a manual script tag:

```tsx
import { FieldworkOverlay } from '@kevinliu/fieldwork/next';

<FieldworkOverlay enabled={process.env.NODE_ENV === 'development'} />
```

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

## Fieldwork capability registry

`FIELDWORK_CAPABILITIES` is the executable projection of Kevin-Wiki design knowledge. Each entry declares a stage (`build`, `motion`, `improve`, `verify`, or `artifact`), invocation, expected outputs, status, agent instruction, tags, and source provenance. Loading a capability in the board attaches it to the current brief. The daemon then includes the exact loadout in agent context and the approved `DESIGN.md` contract.

Frontend and server consumers that only need the registry can use the tree-shakeable subpath without loading the daemon graph:

```ts
import { FIELDWORK_CAPABILITIES } from '@kevinliu/fieldwork/capabilities';
```

The registry deliberately separates installed routes from native, planned, and reference-only capabilities. A source post does not become an active dependency merely because it appears in the board.

## Current boundary

Fieldwork currently injects through Vite, the Next.js App Router bridge, or a manual development script. Arbitrary remote-page/browser-extension attachment, user-uploaded board media, perceptual diff overlays, source-map-to-component navigation, backend adapters beyond local Codex/Claude, and shared/team history remain explicit follow-on work.
