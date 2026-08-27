// Fieldwork public API.
export { ComponentLibrary } from './types.js';
export { DesignSystemEvaluator } from './designSystemEvaluator.js';
export { COMPONENT_LIBRARY_INDEX, COMPONENT_CATEGORIES, getComponentLibraryByNeed, getComponentsByCategory } from './componentLibrary.js';
export { startDaemon, daemonAlive, daemonHealth } from './daemon.js';
export { fieldwork, designIDE } from './vite-plugin.js';
export { ClaudeCodeAdapter } from './claudeCodeAdapter.js';
export { CodexAdapter } from './codexAdapter.js';
export { DESIGN_FIXTURES } from './designFixtures.js';
export { FIELDWORK_CAPABILITIES, formatCapabilitiesForAgent, getFieldworkCapabilities, getFieldworkCapability } from './fieldworkCapabilities.js';
export { DEFAULT_DAEMON_PORT } from './protocol.js';
/** Inject the overlay into any running page by loading the daemon's bundle. */
export function injectOverlay(options = {}) {
    const port = options.port ?? 9876;
    window.__FIELDWORK_PORT__ = port;
    const script = document.createElement('script');
    script.src = `http://127.0.0.1:${port}/overlay.js`;
    script.defer = true;
    document.head.appendChild(script);
}
/** Parse a DESIGN.md-style token table into a DesignSystemConfig. */
export function parseDesignSystemMarkdown(markdown) {
    const lines = markdown.split('\n');
    const tokens = {};
    let inTokensSection = false;
    for (const line of lines) {
        if (line.includes('## Token')) {
            inTokensSection = true;
            continue;
        }
        if (inTokensSection && line.startsWith('| `')) {
            const match = line.match(/\| `([^`]+)` \| ([^|]+) \| ([^|]+) \|/);
            if (match) {
                const [, name, value, category] = match;
                tokens[name.trim()] = {
                    name: name.trim(),
                    value: value.trim(),
                    category: category.trim(),
                    tier: 'primitive'
                };
            }
        }
    }
    return {
        name: 'Custom Design System',
        version: '1.0.0',
        tokens,
        presets: {},
        enforceRules: {
            banHardcodedColors: true,
            banArbitrarySpacing: true,
            banRandomZIndex: true,
            requireTokenDocumentation: true
        }
    };
}
//# sourceMappingURL=index.js.map