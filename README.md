# Design IDE

Design IDE is a browser-native visual development studio for coding agents. It attaches to the application you are already running and keeps the exact DOM, design-system findings, agent conversation, annotations, source references, screenshots, and reversible source snapshots in one workflow.

It is not a website builder and not a chat sidebar. The running application remains the canvas; Design IDE is the evidence and control layer around it.

## What ships

- **Live website chassis:** four bounded frosted-metal perimeter rails and SVG-backed navbar, utility, sidebar, conversation, and dock bays form one continuous cutout frame around the uncompressed running app; the sidebar overlays the canvas on desktop and becomes a full attached surface on mobile.
- **Version navigation rail:** hover or focus the left-edge tick rail to preview visual iterations, click to select without restoring source, and open Evidence, Compare, or Revise directly; the rail becomes horizontal on mobile.
- **Connected tool trapezoid:** color/tokens, chat, DOM selection, screenshot capture, drawing, audit, and the full command surface share one attached trapezoid instead of floating as separate controls.
- **Conversation artifact tray:** a narrow collapsed capsule sits above the wider trapezoid, expands on demand, and keeps each message's brief, page/DOM, audit, drawing, response, and visual receipts directly beneath that message.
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

The overlay uses ABC Monument Grotesk as its primary interface family when
installed, with Monument-family and system grotesk fallbacks. Technical receipts
remain mono.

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

The daemon checks whether the selected CLI is available and reports readiness in the studio. It does not copy credentials into the project.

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

Open [http://127.0.0.1:5173](http://127.0.0.1:5173). The example intentionally contains design-system violations so the inspector and page audit have useful evidence.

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
