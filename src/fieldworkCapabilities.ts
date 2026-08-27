export type FieldworkCapabilityKind = 'skill' | 'tool' | 'workflow' | 'script';
export type FieldworkCapabilityStage = 'build' | 'motion' | 'improve' | 'verify' | 'artifact';
export type FieldworkCapabilityStatus = 'native' | 'installed' | 'reference' | 'planned';

export interface FieldworkCapabilitySource {
  label: string;
  url: string;
}

/**
 * An executable design capability, compiled from Kevin-Wiki skills plus the
 * X/Discord evidence that materially changes the Fieldwork workflow.
 */
export interface FieldworkCapability {
  id: string;
  name: string;
  kind: FieldworkCapabilityKind;
  stage: FieldworkCapabilityStage;
  status: FieldworkCapabilityStatus;
  invocation: string;
  description: string;
  agentInstruction: string;
  outputs: string[];
  tags: string[];
  sources: FieldworkCapabilitySource[];
}

const wikiSkill = (slug: string): FieldworkCapabilitySource => ({
  label: `Kevin-Wiki /${slug}`,
  url: `https://github.com/Kevin-Liu-01/Kevin-Wiki/tree/main/skills/engineering/${slug}`
});

/**
 * Curated execution surface rather than an indiscriminate tool dump. Each row
 * owns a distinct job or proof artifact in the Fieldwork design loop.
 */
export const FIELDWORK_CAPABILITIES: FieldworkCapability[] = [
  {
    id: 'frontend-frontier', name: 'Frontend Frontier', kind: 'skill', stage: 'build', status: 'installed', invocation: '/frontend-frontier',
    description: 'Locks an art-direction, motion, and depth thesis before selecting a frontend stack.',
    agentInstruction: 'Use Frontend Frontier to define one specific art direction, token system, runtime stack, and proof plan before implementation.',
    outputs: ['art-direction thesis', 'token plan', 'runtime routing'], tags: ['art-direction', 'tokens', 'stack'], sources: [wikiSkill('frontend-frontier')]
  },
  {
    id: 'frontend-design', name: 'Frontend Design', kind: 'skill', stage: 'build', status: 'installed', invocation: '/frontend-design',
    description: 'Builds distinctive production UI while rejecting generic AI composition and copy.',
    agentInstruction: 'Apply the Frontend Design skill and preserve the product identity instead of default SaaS patterns.',
    outputs: ['implemented interface', 'responsive states'], tags: ['taste', 'frontend', 'anti-slop'], sources: [wikiSkill('frontend-design')]
  },
  {
    id: 'component-routing', name: 'Animated Component Routing', kind: 'skill', stage: 'build', status: 'installed', invocation: '/animated-component-libraries',
    description: 'Selects one accessible component source per family across primitives, blocks, charts, icons, and effects.',
    agentInstruction: 'Route each component family through Animated Component Libraries and record why the selected source fits the job.',
    outputs: ['component-source decision', 'dependency list'], tags: ['components', 'registries', 'charts'], sources: [wikiSkill('animated-component-libraries')]
  },
  {
    id: 'stitch', name: 'Stitch Design Bridge', kind: 'skill', stage: 'build', status: 'installed', invocation: '/stitch',
    description: 'Moves between design systems, generated designs, static HTML, and code-to-design artifacts.',
    agentInstruction: 'Use Stitch only when a design-to-code or code-to-design bridge improves editability; preserve the project contract.',
    outputs: ['design artifact', 'HTML extraction', 'design markdown'], tags: ['design-to-code', 'artboard'], sources: [wikiSkill('stitch')]
  },
  {
    id: 'dom-artboards', name: 'Context-rich DOM Artboards', kind: 'workflow', stage: 'build', status: 'planned', invocation: 'fieldwork:capture-artboard',
    description: 'Captures a page or component as editable layers enriched with component, source-file, semantic, and token identity.',
    agentInstruction: 'Capture the selected live component into a context-rich artboard, retain source ownership and mock state, then return an inspectable source patch.',
    outputs: ['DOM layer tree', 'forked artboard', 'source patch'], tags: ['dom', 'layers', 'artboard'], sources: [
      { label: 'Luka Ivanovic — code-native design tool', url: 'https://x.com/lukaivanovic/status/2079178687409279303' }
    ]
  },
  {
    id: 'motion-polish', name: 'Design Engineering Polish', kind: 'skill', stage: 'motion', status: 'installed', invocation: '/design-engineering-polish',
    description: 'Routes stagger, direction-aware transitions, crossfades, layout animation, and invisible interaction details.',
    agentInstruction: 'Run Design Engineering Polish, name the motion job, and keep every interaction interruptible.',
    outputs: ['motion critique', 'polished interaction'], tags: ['motion', 'micro-interaction'], sources: [wikiSkill('design-engineering-polish')]
  },
  {
    id: 'transitions-dev', name: 'Transition Recipes', kind: 'skill', stage: 'motion', status: 'installed', invocation: '/transitions-dev',
    description: 'Applies production transition recipes for common interface states and motion-token cleanup.',
    agentInstruction: 'Use Transition Recipes for bounded UI state changes; avoid transition: all and verify rapid reversal.',
    outputs: ['transition implementation', 'motion-token changes'], tags: ['css', 'transitions', 'states'], sources: [wikiSkill('transitions-dev')]
  },
  {
    id: 'motion-framer', name: 'Motion for React', kind: 'skill', stage: 'motion', status: 'installed', invocation: '/motion-framer',
    description: 'Owns component, presence, layout, and gesture animation in React.',
    agentInstruction: 'Use Motion for React for component state, layout, presence, or gesture motion and include reduced-motion behavior.',
    outputs: ['Motion implementation', 'variants and transitions'], tags: ['react', 'layout', 'gesture'], sources: [wikiSkill('motion-framer')]
  },
  {
    id: 'gsap-scrolltrigger', name: 'GSAP + ScrollTrigger', kind: 'skill', stage: 'motion', status: 'installed', invocation: '/gsap-scrolltrigger',
    description: 'Owns timeline-heavy choreography, scroll scenes, pinning, and complex sequencing.',
    agentInstruction: 'Use GSAP only for choreography that needs a real timeline; keep the page navigable without the scroll layer.',
    outputs: ['GSAP timeline', 'scroll choreography'], tags: ['timeline', 'scroll', 'choreography'], sources: [wikiSkill('gsap-scrolltrigger')]
  },
  {
    id: 'spring-physics', name: 'React Spring Physics', kind: 'skill', stage: 'motion', status: 'installed', invocation: '/react-spring-physics',
    description: 'Tunes physical motion through stiffness, damping, mass, overshoot, and settle time.',
    agentInstruction: 'Use spring physics when physical continuity matters; expose settle time and overshoot rather than inventing a linear duration.',
    outputs: ['spring parameters', 'sampled curve'], tags: ['spring', 'physics', 'curve'], sources: [wikiSkill('react-spring-physics')]
  },
  {
    id: 'animation-timeline', name: 'Animation Inventory + Timeline', kind: 'workflow', stage: 'motion', status: 'planned', invocation: 'fieldwork:inspect-motion',
    description: 'Detects CSS, WAAPI, Motion, GSAP, and scroll-linked animation, then supports replay, scrubbing, grouping, and proof.',
    agentInstruction: 'Inventory animations on the selected surface, classify controllability, scrub from one master playhead, and attach deterministic motion proof.',
    outputs: ['animation inventory', 'timeline manifest', 'filmstrip', 'recorded clip'], tags: ['scrub', 'timeline', 'proof'], sources: [
      { label: 'Discord — Fieldwork animation testing', url: 'https://x.com/joshpuckett/status/2079014450712203291' },
      { label: 'DialKit', url: 'https://github.com/joshpuckett/dialkit' }
    ]
  },
  {
    id: 'lottie', name: 'Lottie Animation', kind: 'skill', stage: 'motion', status: 'installed', invocation: '/lottie-animations',
    description: 'Creates and integrates supplied or generated vector motion assets.',
    agentInstruction: 'Use Lottie only for bounded vector assets; preserve a static fallback and do not use it for ordinary UI state.',
    outputs: ['Lottie JSON', 'runtime integration'], tags: ['vector', 'asset'], sources: [wikiSkill('lottie-animations')]
  },
  {
    id: 'web-3d', name: 'Web 3D + Shader Routing', kind: 'skill', stage: 'motion', status: 'installed', invocation: '/web3d-integration-patterns',
    description: 'Routes Three.js, React Three Fiber, shaders, GSAP, and lightweight 3D without mixing runtimes casually.',
    agentInstruction: 'Use Web3D routing only when spatial behavior carries product meaning; set a performance budget and static fallback first.',
    outputs: ['3D runtime decision', 'fallback', 'performance budget'], tags: ['3d', 'shader', 'webgl'], sources: [wikiSkill('web3d-integration-patterns')]
  },
  {
    id: 'interface-feel', name: 'Make Interfaces Feel Better', kind: 'skill', stage: 'improve', status: 'installed', invocation: '/make-interfaces-feel-better',
    description: 'Polishes hierarchy, hover/press states, shadows, borders, typography, and interaction timing.',
    agentInstruction: 'Run the interface-feel pass after structure is correct and fix the smallest details that materially improve feedback and clarity.',
    outputs: ['micro-polish findings', 'targeted fixes'], tags: ['polish', 'feedback', 'details'], sources: [wikiSkill('make-interfaces-feel-better')]
  },
  {
    id: 'spacing-pass', name: 'Dedicated Spacing Pass', kind: 'workflow', stage: 'improve', status: 'native', invocation: 'fieldwork:improve-spacing',
    description: 'Audits internal rhythm, layout rhythm, optical alignment, and stable dimensions independently.',
    agentInstruction: 'Perform a dedicated spacing pass against the project scale; report repeated arbitrary values and optical misalignment.',
    outputs: ['spacing findings', 'token changes'], tags: ['spacing', 'rhythm', 'optical'], sources: [
      { label: 'X — spacing workflow', url: 'https://x.com/marcelkargul/status/2076795540545642643' }
    ]
  },
  {
    id: 'loading-states', name: 'Loading States', kind: 'skill', stage: 'improve', status: 'installed', invocation: '/loading-screens',
    description: 'Designs skeletons and compact pending states that preserve final layout.',
    agentInstruction: 'Audit every asynchronous surface and add dimension-preserving skeleton or inline pending feedback with accessible status text.',
    outputs: ['loading-state implementation'], tags: ['loading', 'skeleton', 'async'], sources: [wikiSkill('loading-screens')]
  },
  {
    id: 'color-system', name: 'OKLCH Color System', kind: 'skill', stage: 'improve', status: 'installed', invocation: '/oklch-skill',
    description: 'Builds perceptual palettes, gamut-safe ramps, themes, and contrast-aware semantic colors.',
    agentInstruction: 'Use OKLCH to tune the project palette and verify contrast and gamut boundaries in light and dark themes.',
    outputs: ['palette', 'semantic tokens', 'contrast proof'], tags: ['color', 'oklch', 'themes'], sources: [wikiSkill('oklch-skill')]
  },
  {
    id: 'font-switcher', name: 'Live Font Switcher', kind: 'script', stage: 'improve', status: 'installed', invocation: '/font-switcher-dev-tool',
    description: 'Adds a temporary persistent font comparison surface for real-app evaluation.',
    agentInstruction: 'Use the live font switcher to compare candidate type systems in the running product, then remove the dev surface after selection.',
    outputs: ['font comparison surface', 'selected type decision'], tags: ['typography', 'devtool'], sources: [wikiSkill('font-switcher-dev-tool')]
  },
  {
    id: 'accessibility', name: 'WCAG Accessibility Audit', kind: 'skill', stage: 'verify', status: 'installed', invocation: '/accessibility',
    description: 'Audits keyboard, focus, semantics, contrast, motion, and assistive-technology behavior.',
    agentInstruction: 'Run the accessibility audit against the rendered surface and treat keyboard, focus, semantic, contrast, and reduced-motion failures as blockers.',
    outputs: ['WCAG findings', 'accessibility fixes'], tags: ['wcag', 'keyboard', 'contrast'], sources: [wikiSkill('accessibility')]
  },
  {
    id: 'web-guidelines', name: 'Web Interface Guidelines', kind: 'skill', stage: 'verify', status: 'installed', invocation: '/web-design-guidelines',
    description: 'Audits implementation against current web-interface and accessibility conventions.',
    agentInstruction: 'Run Web Interface Guidelines on the changed UI and return file-level findings plus rendered proof.',
    outputs: ['guideline audit'], tags: ['guidelines', 'ui', 'a11y'], sources: [wikiSkill('web-design-guidelines')]
  },
  {
    id: 'design-review', name: 'Design Review', kind: 'skill', stage: 'verify', status: 'installed', invocation: '/gstack-design-review',
    description: 'Runs a rendered multi-category design and UX audit with explicit grades and prioritized findings.',
    agentInstruction: 'Run Design Review on the real app, score hierarchy, typography, spacing, states, responsive behavior, motion, content, performance, and AI slop.',
    outputs: ['design grade', 'AI-slop grade', 'prioritized findings'], tags: ['audit', 'taste', 'ux'], sources: [wikiSkill('gstack-design-review')]
  },
  {
    id: 'real-app-qa', name: 'Real-app QA', kind: 'skill', stage: 'verify', status: 'installed', invocation: '/gstack-qa',
    description: 'Walks critical flows in a real browser with screenshots, responsive checks, and regression evidence.',
    agentInstruction: 'Run real-app QA across critical flows and canonical viewports; attach reproduction evidence for every finding.',
    outputs: ['QA report', 'screenshots', 'regression tests'], tags: ['browser', 'responsive', 'regression'], sources: [wikiSkill('gstack-qa'), {
      label: 'X — verifier with PR media', url: 'https://x.com/jasonzhou1993/status/2076981516857667664'
    }]
  },
  {
    id: 'react-doctor', name: 'React Doctor', kind: 'script', stage: 'verify', status: 'installed', invocation: 'npx react-doctor@latest',
    description: 'Scores React health and security after agent-authored frontend changes.',
    agentInstruction: 'Run React Doctor from the actual app root, preserve the before/after score, fix systemic issues, and rerun project checks.',
    outputs: ['React health score', 'rule findings'], tags: ['react', 'doctor', 'security'], sources: [wikiSkill('react-doctor')]
  },
  {
    id: 'dogfood', name: 'Dogfood Walk', kind: 'skill', stage: 'verify', status: 'installed', invocation: '/dogfood',
    description: 'Explores the product like a skeptical user and records UX and functional failures with reproduction media.',
    agentInstruction: 'Dogfood the changed surface as a first-time user and log every pause, guess, dead end, or recovery failure with evidence.',
    outputs: ['UX findings', 'repro screenshots', 'repro video'], tags: ['ux', 'exploratory', 'evidence'], sources: [wikiSkill('dogfood')]
  },
  {
    id: 'improve', name: 'Improve Advisor', kind: 'skill', stage: 'verify', status: 'installed', invocation: '/improve',
    description: 'Uses a high-capability model to audit and write self-contained execution plans for later agents.',
    agentInstruction: 'Use Improve for a read-only product/codebase audit; write prioritized self-contained plans and do not mix planning with implementation.',
    outputs: ['prioritized findings', 'implementation plans'], tags: ['planning', 'audit', 'handoff'], sources: [wikiSkill('improve'), {
      label: 'X — /improve workflow', url: 'https://x.com/shadcn/status/2064671802509410806'
    }]
  },
  {
    id: 'local-artifact-review', name: 'Local Artifact Review', kind: 'tool', stage: 'artifact', status: 'reference', invocation: 'npx -y lavish-axi',
    description: 'Opens generated HTML locally, targets exact elements or text, queues feedback, and audits broken layout before review.',
    agentInstruction: 'Use the local artifact review workflow for generated HTML, diagrams, tables, plans, diffs, or slides; preserve exact target feedback.',
    outputs: ['targeted feedback queue', 'layout audit'], tags: ['html', 'annotation', 'local'], sources: [
      { label: 'X — Lavish artifact review', url: 'https://x.com/itsharmanjot/status/2078027418028147110' },
      { label: 'Lavish repository', url: 'https://github.com/kunchenguid/lavish-axi' }
    ]
  },
  {
    id: 'create-graphics', name: 'Create Graphics', kind: 'skill', stage: 'artifact', status: 'installed', invocation: '/create-graphics',
    description: 'Creates editable brand-aligned diagrams, illustrations, infographics, and product graphics with target-size verification.',
    agentInstruction: 'Route the communication job through Create Graphics; preserve exact labels as editable text and verify the artifact at delivery size.',
    outputs: ['editable source', 'SVG/PNG/WebP', 'verification'], tags: ['diagram', 'illustration', 'svg'], sources: [wikiSkill('create-graphics')]
  },
  {
    id: 'remotion', name: 'Remotion Production', kind: 'skill', stage: 'artifact', status: 'installed', invocation: '/remotion-best-practices',
    description: 'Builds deterministic product videos, motion explainers, and captured interaction sequences in React.',
    agentInstruction: 'Use Remotion for deterministic video output with explicit compositions, frame timing, assets, captions, and render verification.',
    outputs: ['Remotion composition', 'rendered video'], tags: ['video', 'deterministic', 'react'], sources: [wikiSkill('remotion-best-practices')]
  },
  {
    id: 'remocn', name: 'Remocn Video Components', kind: 'skill', stage: 'artifact', status: 'installed', invocation: '/remocn',
    description: 'Provides reusable Remotion scene, text, transition, background, and product-demo components.',
    agentInstruction: 'Use Remocn components when they reduce custom video work, but keep the composition and timing source-owned.',
    outputs: ['video component composition'], tags: ['video', 'components', 'timeline'], sources: [wikiSkill('remocn')]
  }
];

export function getFieldworkCapability(id: string): FieldworkCapability | undefined {
  return FIELDWORK_CAPABILITIES.find((capability) => capability.id === id);
}

export function getFieldworkCapabilities(ids: string[]): FieldworkCapability[] {
  const selected = new Set(ids);
  return FIELDWORK_CAPABILITIES.filter((capability) => selected.has(capability.id));
}

export function formatCapabilitiesForAgent(ids: string[]): string {
  return getFieldworkCapabilities(ids)
    .map((capability) => `- ${capability.name} (${capability.invocation}): ${capability.agentInstruction} Required outputs: ${capability.outputs.join(', ')}.`)
    .join('\n');
}
