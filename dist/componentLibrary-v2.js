/**
 * Component Library Sources - Routing per wiki/design/component-library-sources.md
 *
 * Default routing order:
 * 1. Radix UI / Base UI (behavior primitives)
 * 2. shadcn/ui + local components (owned app components)
 * 3. Blocks.so + shadcn registries (registry blocks)
 * 4. Kevin-special sources (Skiper, Cult, Chanh Dai, Evil Charts, React Bits, Shaders)
 * 5. Effects and motion libraries
 *
 * Agent use: Pick ONE source per component family. Avoid mixing many libraries.
 */
// Comprehensive component library index
export const COMPONENT_LIBRARIES = [
    // === TIER 1: Behavior Primitives (Radix / Base UI) ===
    {
        name: 'Radix UI',
        category: 'primitive',
        tier: 1,
        url: 'https://www.radix-ui.com/',
        description: 'Unstyled, accessible components for building design systems',
        bestFor: ['Dialog', 'Menu', 'Select', 'Popovers', 'Focus management', 'Keyboard handling'],
        dependencies: ['@radix-ui/react-*', '@radix-ui/primitive'],
        license: 'MIT',
        icon: '⚙️'
    },
    {
        name: 'Base UI',
        category: 'primitive',
        tier: 1,
        url: 'https://base-ui.com/',
        description: 'Unstyled React components and hooks from MUI',
        bestFor: ['Form controls', 'Accessibility', 'WAI-ARIA compliance'],
        dependencies: ['@mui/base'],
        license: 'MIT'
    },
    // === TIER 2: Owned App Components (shadcn + local) ===
    {
        name: 'shadcn/ui',
        category: 'component',
        tier: 2,
        url: 'https://ui.shadcn.com/',
        description: 'Copy-paste component collection built on Radix and Tailwind',
        bestFor: ['Application UI', 'Dashboards', 'Forms', 'Tables', 'Responsive layouts'],
        dependencies: ['react', 'react-dom', 'tailwindcss', '@radix-ui/*'],
        license: 'MIT',
        icon: '🎨'
    },
    {
        name: 'shadcn Registry',
        category: 'block',
        tier: 2,
        url: 'https://www.shadcnblocks.com/',
        description: 'Large collection of shadcn/ui blocks, components, and templates',
        bestFor: ['Quick component variants', 'Full-page templates', 'Dashboard shells'],
        dependencies: ['shadcn/ui'],
        license: 'MIT'
    },
    // === TIER 3: Registry & Block Discovery ===
    {
        name: 'Blocks.so',
        category: 'block',
        tier: 3,
        url: 'https://blocks.so/',
        description: 'Large shadcn/Radix/Base block catalog for pages and sections',
        bestFor: ['Marketing pages', 'Dashboard layouts', 'Feature sections', 'Form blocks'],
        dependencies: [],
        license: 'Varies'
    },
    {
        name: 'Shadcn Studio',
        category: 'block',
        tier: 3,
        url: 'https://shadcnstudio.com/',
        description: 'Radix/Base blocks, templates, themes, Figma kit',
        bestFor: ['Theme workflows', 'Figma integration', 'Builder tools'],
        dependencies: ['shadcn/ui'],
        license: 'MIT'
    },
    {
        name: 'Shadcn Space',
        category: 'block',
        tier: 3,
        url: 'https://shadcnspace.com/',
        description: 'Base/Radix blocks, templates, SaaS dashboards, Motion variants',
        bestFor: ['SaaS layouts', 'Dashboard shells', 'Animated variants'],
        dependencies: ['shadcn/ui', 'motion'],
        license: 'MIT'
    },
    {
        name: 'Origin UI',
        category: 'block',
        tier: 3,
        url: 'https://github.com/shadcn/originui',
        description: 'Copy-paste React/Tailwind app UI variants',
        bestFor: ['Landing pages', 'Product pages', 'Ready-made layouts'],
        dependencies: ['react', 'tailwindcss'],
        license: 'MIT'
    },
    {
        name: 'Tailark',
        category: 'block',
        tier: 3,
        url: 'https://tailark.com/',
        description: 'shadcn marketing blocks, pages, illustrations, product sections',
        bestFor: ['Marketing websites', 'Product pages', 'Landing pages'],
        dependencies: ['tailwindcss'],
        license: 'MIT'
    },
    {
        name: 'Crafter Elements',
        category: 'block',
        tier: 3,
        url: 'https://crafter.so/',
        description: 'shadcn registry with auth, AI, payments, uploads, and provider blocks',
        bestFor: ['Full-stack providers', 'Authentication UI', 'AI integration patterns'],
        dependencies: ['shadcn/ui', 'next.js'],
        license: 'MIT'
    },
    {
        name: 'Kibo UI',
        category: 'block',
        tier: 3,
        url: 'https://www.kibo-ui.com/',
        description: 'Accessible shadcn registry with 1000+ functional patterns',
        bestFor: ['Code blocks', 'Tables', 'Dropzones', 'Complex widgets'],
        dependencies: ['shadcn/ui'],
        license: 'MIT'
    },
    {
        name: 'Dashboard Blocks / Efferd',
        category: 'block',
        tier: 3,
        url: 'https://efferd.com/blocks/dashboard',
        description: 'Dense shadcn/Base/Radix analytics dashboard components',
        bestFor: ['Admin dashboards', 'Analytics', 'KPI displays', 'Chart layouts'],
        dependencies: ['shadcn/ui', 'recharts'],
        license: 'Varies'
    },
    // === TIER 4: Kevin-Special Craft Sources ===
    {
        name: 'Skiper UI',
        category: 'component',
        tier: 4,
        url: 'https://skiper-ui.com/',
        description: 'Uncommon editable Next.js + Tailwind + Motion components',
        bestFor: ['Distinctive UI', 'Animated components', 'Premium feel'],
        dependencies: ['next.js', 'tailwindcss', 'motion'],
        license: 'MIT',
        icon: '✨'
    },
    {
        name: 'Cult UI',
        category: 'component',
        tier: 4,
        url: 'https://www.cult-ui.com/',
        description: 'Animated shadcn blocks, AI-agent artifacts, animated templates',
        bestFor: ['AI product surfaces', 'Agent interfaces', 'Animated blocks'],
        dependencies: ['shadcn/ui', 'motion', 'framer-motion'],
        license: 'MIT'
    },
    {
        name: 'Chanh Dai Components',
        category: 'component',
        tier: 4,
        url: 'https://chanhdai.com/components/showcase',
        description: 'Pixel-exact Tailwind/shadcn components and design patterns',
        bestFor: ['High-polish UI', 'Spacing mastery', 'Component documentation'],
        dependencies: ['tailwindcss', 'shadcn/ui'],
        license: 'MIT',
        icon: '🎯'
    },
    {
        name: 'Evil Charts',
        category: 'chart',
        tier: 4,
        url: 'https://evilcharts.com/docs',
        description: 'Chart components and dashboard chart treatments',
        bestFor: ['Data visualization', 'Chart composition', 'Recharts patterns'],
        dependencies: ['recharts', 'shadcn/ui'],
        license: 'MIT'
    },
    {
        name: 'React Bits',
        category: 'effect',
        tier: 4,
        url: 'https://reactbits.dev/',
        description: 'Animated backgrounds, text effects, docks, particles, creative tools',
        bestFor: ['Text effects', 'Animated backgrounds', 'Docks', 'Particle effects'],
        dependencies: ['react', 'framer-motion'],
        license: 'MIT'
    },
    {
        name: 'Shaders.com',
        category: 'effect',
        tier: 4,
        url: 'https://shaders.com/',
        description: 'Composable WebGPU shader effects and visual materials',
        bestFor: ['Shader effects', 'Visual materials', 'WebGPU graphics'],
        dependencies: ['webgpu'],
        license: 'Varies'
    },
    // === TIER 5: Effects and Motion ===
    {
        name: 'Fancy Components',
        category: 'effect',
        tier: 5,
        url: 'https://www.fancycomponents.dev/',
        description: 'Fun/weird animated React components and microinteractions',
        bestFor: ['Playful interactions', 'Expressive motion', 'Decorative effects'],
        dependencies: ['react', 'framer-motion'],
        license: 'MIT'
    },
    {
        name: 'Magic UI',
        category: 'effect',
        tier: 5,
        url: 'https://magicui.design/',
        description: 'Beams, marquees, grids, shimmer, border effects',
        bestFor: ['Beam effects', 'Animated grids', 'Border animations'],
        dependencies: ['tailwindcss', 'motion'],
        license: 'MIT'
    },
    {
        name: 'Motion Primitives',
        category: 'effect',
        tier: 5,
        url: 'https://motionprimitives.com/',
        description: 'Open-source React/Tailwind motion components',
        bestFor: ['Microinteractions', 'Animated primitives', 'Motion foundations'],
        dependencies: ['motion', 'tailwindcss'],
        license: 'MIT'
    },
    {
        name: 'Kokonut UI',
        category: 'component',
        tier: 5,
        url: 'https://kokonutui.com/',
        description: '100+ modern React/Next.js components with Motion',
        bestFor: ['Animated shadcn-like components', 'Polished interactions'],
        dependencies: ['shadcn/ui', 'motion'],
        license: 'MIT'
    },
    // === REFERENCE & GUIDES ===
    {
        name: 'Radix Themes',
        category: 'reference',
        tier: 2,
        url: 'https://www.radix-ui.com/themes',
        description: 'Complete themed Radix components (alternative to shadcn)',
        bestFor: ['Full design system', 'Themed components', 'System consistency'],
        dependencies: ['@radix-ui/themes'],
        license: 'MIT'
    },
    {
        name: 'ReUI Figma Design System',
        category: 'reference',
        tier: 2,
        url: 'https://www.figma.com/community/file/1649373313065184861/shadcn-ui-design-system-by-reui',
        description: 'shadcn component, token, variant, and state reference in Figma',
        bestFor: ['Design handoff', 'Component reference', 'Visual parity audit'],
        dependencies: ['figma'],
        license: 'Varies'
    },
    {
        name: 'Astryx Design System',
        category: 'reference',
        tier: 3,
        url: 'https://github.com/facebook/astryx',
        description: 'Agent-ready Meta design system with themes, templates, CLI',
        bestFor: ['Full design system', 'Agent conventions', 'Theme infrastructure'],
        dependencies: ['react', 'stylex'],
        license: 'MIT'
    },
    {
        name: 'Cloudflare Kumo',
        category: 'reference',
        tier: 3,
        url: 'https://github.com/cloudflare/kumo',
        description: 'Cloudflare Base UI-backed React library with CLI docs',
        bestFor: ['Base UI alternative', 'Figma/token workflow', 'App components'],
        dependencies: ['@mui/base'],
        license: 'Apache 2.0'
    }
];
/**
 * Get component library suggestions by component type
 */
export function getComponentLibrariesFor(componentType) {
    const typeMap = {
        button: ['Radix UI', 'shadcn/ui', 'Blocks.so'],
        input: ['Radix UI', 'shadcn/ui', 'Blocks.so'],
        form: ['shadcn/ui', 'Blocks.so', 'Crafter Elements'],
        table: ['shadcn/ui', 'Kibo UI', 'Blocks.so'],
        dropdown: ['Radix UI', 'shadcn/ui', 'Blocks.so'],
        modal: ['Radix UI', 'shadcn/ui', 'Blocks.so'],
        card: ['shadcn/ui', 'Blocks.so', 'Origin UI'],
        dashboard: ['shadcn/ui', 'Dashboard Blocks / Efferd', 'Kibo UI'],
        chart: ['Evil Charts', 'Dashboard Blocks / Efferd', 'Recharts'],
        animation: ['React Bits', 'Magic UI', 'Motion Primitives', 'Kokonut UI'],
        slider: ['Radix UI', 'shadcn/ui', 'Blocks.so'],
        tabs: ['Radix UI', 'shadcn/ui', 'Blocks.so'],
        layout: ['Blocks.so', 'Origin UI', 'Tailark'],
        marketing: ['Tailark', 'Blocks.so', 'Origin UI'],
        ai_interface: ['Cult UI', 'Crafter Elements', 'Chanh Dai Components'],
        datepicker: ['shadcn/ui', 'Radix UI'],
        pagination: ['shadcn/ui', 'Blocks.so'],
        breadcrumbs: ['Radix UI', 'shadcn/ui'],
        tooltip: ['Radix UI', 'shadcn/ui'],
        popover: ['Radix UI', 'shadcn/ui']
    };
    const libraryNames = typeMap[componentType.toLowerCase()] || [];
    return COMPONENT_LIBRARIES.filter(lib => libraryNames.includes(lib.name))
        .sort((a, b) => a.tier - b.tier);
}
/**
 * Get libraries by category and tier
 */
export function getComponentLibrariesByTier(tier) {
    return COMPONENT_LIBRARIES.filter(lib => lib.tier === tier)
        .sort((a, b) => a.name.localeCompare(b.name));
}
/**
 * Get all libraries sorted by tier (default routing order)
 */
export function getComponentLibrariesByDefaultOrder() {
    return [...COMPONENT_LIBRARIES].sort((a, b) => a.tier - b.tier);
}
/**
 * Find library by name
 */
export function findComponentLibrary(name) {
    return COMPONENT_LIBRARIES.find(lib => lib.name.toLowerCase() === name.toLowerCase());
}
/**
 * Get recommended library for a specific UI need
 */
export function getRecommendedLibrary(need) {
    const needMap = {
        'accessible dialog': 'Radix UI',
        'accessible form': 'shadcn/ui',
        'accessible button': 'Radix UI',
        'chart composition': 'Evil Charts',
        'animated background': 'React Bits',
        'shader effect': 'Shaders.com',
        'dashboard': 'Dashboard Blocks / Efferd',
        'marketing page': 'Tailark',
        'ai interface': 'Cult UI',
        'pixel-perfect component': 'Chanh Dai Components',
        'motion primitive': 'Motion Primitives',
        'complex form': 'shadcn/ui'
    };
    const libraryName = needMap[need.toLowerCase()];
    return libraryName ? findComponentLibrary(libraryName) || null : null;
}
// Re-export for backwards compatibility
export const COMPONENT_LIBRARY_INDEX = COMPONENT_LIBRARIES;
export function getComponentLibraryByNeed(need) {
    return getRecommendedLibrary(need);
}
//# sourceMappingURL=componentLibrary-v2.js.map