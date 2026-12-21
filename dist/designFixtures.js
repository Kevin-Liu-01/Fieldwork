// Prioritize a relevant starting point, but keep every search result and
// preserve the curated order for equally relevant references.
export function ideasFor(fixtures, element) {
    if (!element)
        return fixtures;
    const topics = element.matches('button,a[href],input,select,textarea,summary,[role="button"],[role="link"],[role="tab"],[role="switch"]')
        ? ['interaction', 'details', 'spacing']
        : element.matches('h1,h2,h3,h4,h5,h6,p,label,span,blockquote,[role="heading"]')
            ? ['type', 'rhythm', 'brand']
            : element.matches('img,picture,video,figure,header')
                ? ['brand', 'composition', 'responsive']
                : ['layout', 'composition', 'spacing'];
    const score = (fixture) => topics.reduce((sum, topic, i) => sum + (fixture.tags.includes(topic) ? topics.length - i : 0), 0);
    return [...fixtures].sort((a, b) => score(b) - score(a));
}
/** Kevin-selected references. These are evaluation fixtures, not a generic inspiration feed. */
export const DESIGN_FIXTURES = [
    {
        id: 'anti-ai-slop',
        title: 'Anti-AI-slop frontend discipline',
        source: 'X · selected 2026-07-14',
        url: 'https://x.com/i/status/2076877282312954311',
        kind: 'workflow',
        tags: ['taste', 'constraints', 'frontend'],
        use: 'Check that generated UI has a specific product thesis instead of default gradients, card grids, and generic copy.'
    },
    {
        id: 'real-app-verifier',
        title: 'Real-app verifier with PR media',
        source: 'X · selected 2026-07-14',
        url: 'https://x.com/i/status/2076981516857667664',
        kind: 'workflow',
        tags: ['verification', 'screenshots', 'video'],
        use: 'Drive the actual app and attach screenshots or video before approval.'
    },
    {
        id: 'approval-artifacts',
        title: 'Skill-chain approval artifacts',
        source: 'X · selected 2026-07-14',
        url: 'https://x.com/i/status/2076734778188193841',
        kind: 'workflow',
        tags: ['agents', 'approval', 'evidence'],
        use: 'Make approve, revise, and deny decisions durable and inspectable.'
    },
    {
        id: 'clean-bento',
        title: 'Clean bento composition',
        source: 'X · selected 2026-07-14',
        url: 'https://x.com/i/status/2077000735171182990',
        kind: 'interface',
        tags: ['layout', 'bento', 'composition'],
        use: 'Evaluate hierarchy, density, alignment, and whether every tile earns its place.'
    },
    {
        id: 'premium-landing',
        title: 'Premium technical landing-page language',
        source: 'X · selected 2026-07-14',
        url: 'https://x.com/i/status/2076922010446508291',
        kind: 'interface',
        tags: ['landing-page', 'premium', 'brand'],
        use: 'Set the bar for restrained technical branding and product-specific visual character.'
    },
    {
        id: 'morphing-type',
        title: 'Morphing typography diagrams',
        source: 'X · selected 2026-07-14',
        url: 'https://x.com/i/status/2077014950346953094',
        kind: 'typography',
        tags: ['type', 'motion', 'multilingual'],
        use: 'Guide evolving letterforms and multilingual typography experiments without sacrificing legibility.'
    },
    {
        id: 'spacing-workflow',
        title: 'Spacing as a dedicated workflow',
        source: 'X · selected 2026-07-14',
        url: 'https://x.com/i/status/2076795540545642643',
        kind: 'system',
        tags: ['spacing', 'rhythm', 'tokens'],
        use: 'Audit spacing independently: internal rhythm, layout rhythm, optical alignment, and stable dimensions.'
    },
    {
        id: 'dashboard-detail',
        title: 'Dashboard detail and density',
        source: 'X · selected 2026-07-14',
        url: 'https://x.com/i/status/2076683334441464159',
        kind: 'interface',
        tags: ['dashboard', 'density', 'details'],
        use: 'Evaluate dense operational UI, control hierarchy, chart framing, and micro-detail.'
    },
    {
        id: 'dashboard-live',
        title: 'Interactive dashboard reference',
        source: 'X · selected 2026-07-14',
        url: 'https://x.com/i/status/2076730325254725911',
        kind: 'interface',
        tags: ['dashboard', 'interaction', 'browser-proof'],
        use: 'Compare real interaction behavior, not only a static screenshot.'
    },
    {
        id: 'responsive-quality',
        title: 'Responsive design quality bar',
        source: 'X · selected 2026-07-13',
        url: 'https://x.com/i/status/2076931684029653183',
        kind: 'system',
        tags: ['responsive', 'breakpoints', 'layout'],
        use: 'Require intentional responsive states and stable behavior between canonical breakpoints.'
    }
];
//# sourceMappingURL=designFixtures.js.map