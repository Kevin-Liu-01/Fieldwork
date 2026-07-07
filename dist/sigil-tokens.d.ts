/**
 * Sigil Token System - 519 tokens across 33 categories
 * Source: Kevin's design-system wiki with three-layer architecture
 *
 * Three-layer model:
 * 1. Primitive: raw values (color.gray.950, space.4, radius.8)
 * 2. Semantic: intent/role (color.surface.page, color.text.primary, motion.duration.fast)
 * 3. Component: narrow overrides (button.primary.bg, card.header.radius)
 */
export interface TokenValue {
    value: string;
    type: 'color' | 'space' | 'radius' | 'typography' | 'shadow' | 'motion' | 'opacity' | 'zIndex';
    layer: 'primitive' | 'semantic' | 'component';
    category: string;
    description?: string;
    oklch?: string;
}
export declare const SIGIL_TOKENS: Record<string, TokenValue>;
/**
 * Extract numeric spacing value from token, e.g., space.4 -> 16
 */
export declare function getSpacingPixels(tokenName: string): number | null;
/**
 * Get tokens by category
 */
export declare function getTokensByCategory(category: string): Record<string, TokenValue>;
/**
 * Get tokens by layer
 */
export declare function getTokensByLayer(layer: 'primitive' | 'semantic' | 'component'): Record<string, TokenValue>;
/**
 * Find closest spacing token to a pixel value (for suggestions)
 */
export declare function findNearestSpacingToken(px: number): string;
//# sourceMappingURL=sigil-tokens.d.ts.map