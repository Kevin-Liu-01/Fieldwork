import { ComponentLibrary } from './types.js';
export const COMPONENT_LIBRARY_INDEX = {
    // Foundation - always first
    [ComponentLibrary.RADIX]: {
        name: 'Radix UI',
        url: 'https://www.radix-ui.com/',
        bestFor: ['primitives', 'accessible-behavior', 'unstyled-components'],
        categories: ['form', 'ai-native'],
        framework: 'React',
        license: 'MIT',
        npm: '@radix-ui/*',
        description: 'Headless accessible primitives. Perfect foundation for token-driven design systems.',
        designSystemFit: 'high'
    },
    [ComponentLibrary.SHADCN]: {
        name: 'shadcn/ui',
        url: 'https://ui.shadcn.com/',
        bestFor: ['copy-paste-ownership', 'tailwind', 'customizable-components'],
        categories: ['form', 'blocks', 'dashboard', 'ai-native'],
        framework: 'React + Tailwind + Radix',
        license: 'MIT',
        npm: 'shadcn-ui',
        description: 'Copy-paste component library with full control. Token-friendly by design.',
        designSystemFit: 'high'
    },
    [ComponentLibrary.BASE]: {
        name: 'Base UI',
        url: 'https://base-ui.com/',
        bestFor: ['mui-alternative', 'unstyled-components', 'accessible-behavior'],
        categories: ['form', 'ai-native'],
        framework: 'React',
        license: 'MIT',
        npm: '@mui/base',
        description: 'Headless components by MUI team. Strong accessibility.',
        designSystemFit: 'high'
    },
    // Blocks & Registries
    [ComponentLibrary.BLOCKS_SO]: {
        name: 'Blocks.so',
        url: 'https://blocks.so/',
        bestFor: ['app-sections', 'dashboard-layouts', 'quick-composition'],
        categories: ['blocks', 'dashboard', 'form'],
        framework: 'React + Tailwind',
        license: 'MIT',
        description: 'Large registry of app blocks and dashboard sections. Inspect before inventing.',
        designSystemFit: 'medium'
    },
    [ComponentLibrary.CRAFTER]: {
        name: 'Crafter Elements',
        url: 'https://crafter.station/',
        bestFor: ['full-stack-blocks', 'auth', 'payments', 'uploads', 'nextjs-integration'],
        categories: ['blocks', 'form', 'ai-native'],
        framework: 'Next.js + shadcn + Tailwind',
        license: 'MIT',
        npm: 'crafter-elements',
        description: 'Full-stack provider blocks for Next.js. Auth, AI, payments, webhooks.',
        designSystemFit: 'medium'
    },
    [ComponentLibrary.ORIGIN]: {
        name: 'Origin UI',
        url: 'https://github.com/shadcn/originui',
        bestFor: ['shadcn-variants', 'copy-paste', 'many-style-options'],
        categories: ['blocks', 'form'],
        framework: 'React + Tailwind',
        license: 'MIT',
        description: 'Copy-paste React/Tailwind app UI variants and styles.',
        designSystemFit: 'medium'
    },
    [ComponentLibrary.MAGIC]: {
        name: 'Magic UI',
        url: 'https://magicui.design/',
        bestFor: ['animated-sections', 'beams', 'marquees', 'grids', 'shimmer'],
        categories: ['animated', 'effect', 'motion'],
        framework: 'React + Tailwind',
        license: 'MIT',
        description: 'Animated section components and effects. Structural animations.',
        designSystemFit: 'low'
    },
    [ComponentLibrary.TAILWIND_PLUS]: {
        name: 'Tailwind Plus UI',
        url: 'https://tailwindcss.com/blog/tailwindcss-v4',
        bestFor: ['marketing-blocks', 'ecommerce', 'conventional-polish'],
        categories: ['blocks', 'form'],
        framework: 'Tailwind',
        license: 'MIT',
        description: 'Official Tailwind marketing/app/ecommerce blocks and Catalyst.',
        designSystemFit: 'medium'
    },
    // Kevin's special sources
    [ComponentLibrary.CHANHDAI]: {
        name: 'Chanh Dai Components',
        url: 'https://chanhdai.com/components/showcase',
        bestFor: ['pixel-exact-craft', 'spacing', 'sharp-execution', 'showcase-structure'],
        categories: ['form', 'blocks'],
        framework: 'React + Tailwind',
        license: 'MIT',
        description: 'Pixel-exact Tailwind/shadcn components. Study implementation detail and density.',
        designSystemFit: 'high'
    },
    [ComponentLibrary.SKIPER]: {
        name: 'Skiper UI',
        url: 'https://skiper-ui.com/',
        bestFor: ['uncommon-components', 'specific-ui', 'nextjs-motion'],
        categories: ['animated', 'form', 'blocks'],
        framework: 'Next.js + Tailwind + Motion',
        license: 'MIT',
        description: 'Uncommon editable shadcn/Next.js components with motion.',
        designSystemFit: 'medium'
    },
    [ComponentLibrary.CULT]: {
        name: 'Cult UI',
        url: 'https://www.cult-ui.com/',
        bestFor: ['ai-artifacts', 'animated-blocks', 'templates', 'agent-patterns'],
        categories: ['animated', 'blocks', 'ai-native', 'motion'],
        framework: 'React + Tailwind',
        license: 'MIT',
        description: 'Animated shadcn blocks and AI-agent artifact templates.',
        designSystemFit: 'high'
    },
    [ComponentLibrary.EVILCHARTS]: {
        name: 'Evil Charts',
        url: 'https://evilcharts.com/docs',
        bestFor: ['chart-composition', 'dashboard-charts', 'recharts'],
        categories: ['chart', 'dashboard'],
        framework: 'React + Recharts',
        license: 'MIT',
        npm: 'evilcharts',
        description: 'Chart components and dashboard chart treatments for shadcn/Recharts.',
        designSystemFit: 'low'
    },
    [ComponentLibrary.REACT_BITS]: {
        name: 'React Bits',
        url: 'https://reactbits.dev/',
        bestFor: ['animated-effects', 'text-effects', 'particles', 'docks', 'magnet-cursors'],
        categories: ['animated', 'effect', 'motion'],
        framework: 'React',
        license: 'MIT',
        npm: 'react-bits',
        description: 'Animated backgrounds, text effects, docks, particles. Expressive React effects.',
        designSystemFit: 'low'
    },
    [ComponentLibrary.FANCY]: {
        name: 'Fancy Components',
        url: 'https://www.fancycomponents.dev/',
        bestFor: ['playful-interactions', 'fun-microinteractions', 'animated-details'],
        categories: ['animated', 'effect', 'motion'],
        framework: 'React',
        license: 'MIT',
        description: 'Fun and weird animated React components and microinteractions.',
        designSystemFit: 'low'
    },
    // Motion & Animation
    [ComponentLibrary.MOTION_PRIMITIVES]: {
        name: 'Motion Primitives',
        url: 'https://github.com/ibelick/motion-primitives',
        bestFor: ['animated-primitives', 'react-motion', 'editables', 'microinteractions'],
        categories: ['animated', 'motion'],
        framework: 'React + Motion',
        license: 'MIT',
        npm: 'motion-primitives',
        description: 'Open-source React/Tailwind motion components built with Motion.',
        designSystemFit: 'medium'
    },
    [ComponentLibrary.FRAMER_MOTION]: {
        name: 'Framer Motion',
        url: 'https://www.framer.com/motion/',
        bestFor: ['animation', 'gestures', 'choreography'],
        categories: ['motion'],
        framework: 'React',
        license: 'MIT',
        npm: 'framer-motion',
        description: 'Production animation library for React.',
        designSystemFit: 'low'
    },
    [ComponentLibrary.GSAP]: {
        name: 'GSAP',
        url: 'https://gsap.com/',
        bestFor: ['complex-animation', 'timeline', 'scrolltrigger', 'performance'],
        categories: ['motion', 'animated'],
        framework: 'Any',
        license: 'Standard/Business',
        npm: 'gsap',
        description: 'Professional animation library. Scroll triggers, timelines, performance.',
        designSystemFit: 'low'
    },
    [ComponentLibrary.ANIME]: {
        name: 'Anime.js',
        url: 'https://animejs.com/',
        bestFor: ['lightweight-animation', 'simple-motion', 'browser-animation'],
        categories: ['motion', 'animated'],
        framework: 'Any',
        license: 'MIT',
        npm: 'animejs',
        description: 'Lightweight JavaScript animation library.',
        designSystemFit: 'low'
    },
    // Effects & Shaders
    [ComponentLibrary.SHADERS]: {
        name: 'Shaders.com',
        url: 'https://shaders.com/',
        bestFor: ['webgpu-shaders', 'visual-effects', 'shader-components'],
        categories: ['shader', 'effect'],
        framework: 'React/WebGPU',
        license: 'Various',
        description: 'Composable WebGPU shader effects and agent-native shader search.',
        designSystemFit: 'low'
    },
    'paper-shaders': {
        name: 'Paper Shaders',
        url: 'https://www.paperplanes.world/',
        bestFor: ['shader-effects', 'paper-material', 'visual-effects'],
        categories: ['shader', 'effect'],
        framework: 'WebGL/WebGPU',
        license: 'MIT',
        description: 'Paper-inspired shader effects and material simulations.',
        designSystemFit: 'low'
    }
};
export const COMPONENT_CATEGORIES = {
    foundation: [ComponentLibrary.RADIX, ComponentLibrary.BASE, ComponentLibrary.SHADCN],
    blocks: [
        ComponentLibrary.BLOCKS_SO,
        ComponentLibrary.CRAFTER,
        ComponentLibrary.ORIGIN,
        ComponentLibrary.TAILWIND_PLUS,
        ComponentLibrary.CHANHDAI,
        ComponentLibrary.CULT
    ],
    animated: [
        ComponentLibrary.MAGIC,
        ComponentLibrary.SKIPER,
        ComponentLibrary.CULT,
        ComponentLibrary.REACT_BITS,
        ComponentLibrary.FANCY
    ],
    motion: [
        ComponentLibrary.MOTION_PRIMITIVES,
        ComponentLibrary.FRAMER_MOTION,
        ComponentLibrary.GSAP,
        ComponentLibrary.ANIME
    ],
    data: [ComponentLibrary.EVILCHARTS],
    effects: [ComponentLibrary.REACT_BITS, ComponentLibrary.SHADERS, 'paper-shaders'],
    'ai-native': [ComponentLibrary.CULT, ComponentLibrary.CRAFTER, ComponentLibrary.SHADCN],
    craft: [ComponentLibrary.CHANHDAI, ComponentLibrary.SKIPER, ComponentLibrary.CULT]
};
export function getComponentLibraryByNeed(need) {
    const query = need.toLowerCase();
    const results = [];
    for (const [_key, entry] of Object.entries(COMPONENT_LIBRARY_INDEX)) {
        if (entry.bestFor.some(tag => tag.includes(query)) ||
            entry.name.toLowerCase().includes(query) ||
            entry.description.toLowerCase().includes(query)) {
            results.push(entry);
        }
    }
    return results.sort((a, b) => b.designSystemFit.localeCompare(a.designSystemFit));
}
export function getComponentsByCategory(category) {
    const keys = COMPONENT_CATEGORIES[category] || [];
    return keys
        .map(key => COMPONENT_LIBRARY_INDEX[key] || COMPONENT_LIBRARY_INDEX[key])
        .filter(Boolean);
}
//# sourceMappingURL=componentLibrary.js.map