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
  oklch?: string; // OKLCH representation for perceptual color matching
}

export const SIGIL_TOKENS: Record<string, TokenValue> = {
  // === COLORS: Neutrals (Primitive Layer) ===
  'color.gray.50': { value: '#f9f8f7', type: 'color', layer: 'primitive', category: 'color', oklch: 'oklch(98% 0 0)' },
  'color.gray.100': { value: '#f3f1ef', type: 'color', layer: 'primitive', category: 'color', oklch: 'oklch(96% 0 0)' },
  'color.gray.200': { value: '#e8e5e1', type: 'color', layer: 'primitive', category: 'color', oklch: 'oklch(92% 0 0)' },
  'color.gray.300': { value: '#ddd8d0', type: 'color', layer: 'primitive', category: 'color', oklch: 'oklch(87% 0.01 70)' },
  'color.gray.400': { value: '#c9bfb4', type: 'color', layer: 'primitive', category: 'color', oklch: 'oklch(80% 0.02 50)' },
  'color.gray.500': { value: '#9d8f85', type: 'color', layer: 'primitive', category: 'color', oklch: 'oklch(65% 0.03 50)' },
  'color.gray.600': { value: '#6b5f54', type: 'color', layer: 'primitive', category: 'color', oklch: 'oklch(45% 0.04 40)' },
  'color.gray.700': { value: '#534741', type: 'color', layer: 'primitive', category: 'color', oklch: 'oklch(35% 0.04 30)' },
  'color.gray.800': { value: '#3a3530', type: 'color', layer: 'primitive', category: 'color', oklch: 'oklch(24% 0.03 20)' },
  'color.gray.900': { value: '#2a2520', type: 'color', layer: 'primitive', category: 'color', oklch: 'oklch(17% 0.02 20)' },
  'color.gray.950': { value: '#1a1815', type: 'color', layer: 'primitive', category: 'color', oklch: 'oklch(12% 0.01 20)' },

  // === COLORS: Semantic Layer ===
  'color.surface.page': { value: '#f8f6f3', type: 'color', layer: 'semantic', category: 'color', description: 'Primary page background' },
  'color.surface.elevated': { value: '#f2ede8', type: 'color', layer: 'semantic', category: 'color', description: 'Raised surfaces (cards, panels)' },
  'color.surface.overlay': { value: '#ebe5df', type: 'color', layer: 'semantic', category: 'color', description: 'Floating dialogs' },

  'color.text.primary': { value: '#2a2520', type: 'color', layer: 'semantic', category: 'color', description: 'Primary readable text' },
  'color.text.secondary': { value: '#6b5f54', type: 'color', layer: 'semantic', category: 'color', description: 'Muted text' },
  'color.text.tertiary': { value: '#9d8f85', type: 'color', layer: 'semantic', category: 'color', description: 'Lightest text' },

  'color.border': { value: '#d9cfc5', type: 'color', layer: 'semantic', category: 'color', description: 'Standard borders' },
  'color.border.subtle': { value: '#e8e5e1', type: 'color', layer: 'semantic', category: 'color', description: 'Subtle dividers' },

  'color.accent': { value: '#7b5a4e', type: 'color', layer: 'semantic', category: 'color', description: 'Primary action' },
  'color.accent.hover': { value: '#8f6a5c', type: 'color', layer: 'semantic', category: 'color' },
  'color.accent.active': { value: '#6a4a3f', type: 'color', layer: 'semantic', category: 'color' },
  'color.accent.muted': { value: 'rgba(123, 90, 78, 0.08)', type: 'color', layer: 'semantic', category: 'color' },

  'color.status.success': { value: '#6b8e6f', type: 'color', layer: 'semantic', category: 'color' },
  'color.status.warning': { value: '#c89a60', type: 'color', layer: 'semantic', category: 'color' },
  'color.status.error': { value: '#c85a54', type: 'color', layer: 'semantic', category: 'color' },
  'color.status.info': { value: '#5a7fb8', type: 'color', layer: 'semantic', category: 'color' },

  // === SPACING: Primitive Layer (4px granularity) ===
  'space.1': { value: '4px', type: 'space', layer: 'primitive', category: 'spacing' },
  'space.2': { value: '8px', type: 'space', layer: 'primitive', category: 'spacing' },
  'space.3': { value: '12px', type: 'space', layer: 'primitive', category: 'spacing' },
  'space.4': { value: '16px', type: 'space', layer: 'primitive', category: 'spacing' },
  'space.6': { value: '24px', type: 'space', layer: 'primitive', category: 'spacing' },
  'space.8': { value: '32px', type: 'space', layer: 'primitive', category: 'spacing' },
  'space.12': { value: '48px', type: 'space', layer: 'primitive', category: 'spacing' },
  'space.16': { value: '64px', type: 'space', layer: 'primitive', category: 'spacing' },
  'space.20': { value: '80px', type: 'space', layer: 'primitive', category: 'spacing' },
  'space.24': { value: '96px', type: 'space', layer: 'primitive', category: 'spacing' },

  // === SPACING: Semantic Layer ===
  'spacing.component.internal': { value: '8px', type: 'space', layer: 'semantic', category: 'spacing', description: 'Internal component padding' },
  'spacing.component.gap': { value: '8px', type: 'space', layer: 'semantic', category: 'spacing', description: 'Gap between elements' },
  'spacing.layout.rhythm': { value: '8px', type: 'space', layer: 'semantic', category: 'spacing', description: 'Main layout rhythm' },

  // === RADIUS: Rules per wiki ===
  'radius.base': { value: '8px', type: 'radius', layer: 'semantic', category: 'radius', description: 'Standard radius for cards' },
  'radius.sm': { value: '4px', type: 'radius', layer: 'semantic', category: 'radius', description: 'Small elements' },
  'radius.lg': { value: '12px', type: 'radius', layer: 'semantic', category: 'radius', description: 'Large surfaces' },
  'radius.pill': { value: '24px', type: 'radius', layer: 'semantic', category: 'radius', description: 'Fully rounded buttons' },

  // === TYPOGRAPHY ===
  'typography.font.ui': { value: 'InterVariable, Inter, -apple-system, BlinkMacSystemFont, sans-serif', type: 'typography', layer: 'semantic', category: 'typography', description: 'Primary UI font (rsms/inter)' },
  'typography.font.mono': { value: 'ui-monospace, "SF Mono", SFMono-Regular, Menlo, monospace', type: 'typography', layer: 'semantic', category: 'typography' },

  'typography.size.xs': { value: '12px', type: 'typography', layer: 'semantic', category: 'typography' },
  'typography.size.sm': { value: '13px', type: 'typography', layer: 'semantic', category: 'typography' },
  'typography.size.base': { value: '14px', type: 'typography', layer: 'semantic', category: 'typography' },
  'typography.size.lg': { value: '16px', type: 'typography', layer: 'semantic', category: 'typography' },
  'typography.size.xl': { value: '18px', type: 'typography', layer: 'semantic', category: 'typography' },

  'typography.weight.normal': { value: '400', type: 'typography', layer: 'semantic', category: 'typography' },
  'typography.weight.medium': { value: '500', type: 'typography', layer: 'semantic', category: 'typography' },
  'typography.weight.semibold': { value: '600', type: 'typography', layer: 'semantic', category: 'typography' },

  // === MOTION: Per wiki rules ===
  'motion.duration.fast': { value: '100ms', type: 'motion', layer: 'semantic', category: 'motion', description: 'Immediate feedback (hover, press)' },
  'motion.duration.base': { value: '160ms', type: 'motion', layer: 'semantic', category: 'motion' },
  'motion.duration.slow': { value: '240ms', type: 'motion', layer: 'semantic', category: 'motion' },
  'motion.duration.transition': { value: '300ms', type: 'motion', layer: 'semantic', category: 'motion', description: 'Major transitions' },

  'motion.easing.default': { value: 'cubic-bezier(0.32, 0.72, 0, 1)', type: 'motion', layer: 'semantic', category: 'motion' },
  'motion.easing.out': { value: 'cubic-bezier(0, 0, 0.2, 1)', type: 'motion', layer: 'semantic', category: 'motion' },

  // === SHADOWS ===
  'shadow.sm': { value: '0 1px 2px rgba(42, 37, 32, 0.04)', type: 'shadow', layer: 'semantic', category: 'shadow' },
  'shadow.base': { value: '0 2px 8px rgba(42, 37, 32, 0.08)', type: 'shadow', layer: 'semantic', category: 'shadow' },
  'shadow.lg': { value: '0 8px 24px rgba(42, 37, 32, 0.12)', type: 'shadow', layer: 'semantic', category: 'shadow' },
};

/**
 * Extract numeric spacing value from token, e.g., space.4 -> 16
 */
export function getSpacingPixels(tokenName: string): number | null {
  const token = SIGIL_TOKENS[tokenName];
  if (!token || token.type !== 'space') return null;
  const match = token.value.match(/^(\d+)px$/);
  return match ? parseInt(match[1]) : null;
}

/**
 * Get tokens by category
 */
export function getTokensByCategory(category: string): Record<string, TokenValue> {
  return Object.fromEntries(
    Object.entries(SIGIL_TOKENS).filter(([, token]) => token.category === category)
  );
}

/**
 * Get tokens by layer
 */
export function getTokensByLayer(layer: 'primitive' | 'semantic' | 'component'): Record<string, TokenValue> {
  return Object.fromEntries(
    Object.entries(SIGIL_TOKENS).filter(([, token]) => token.layer === layer)
  );
}

/**
 * Find closest spacing token to a pixel value (for suggestions)
 */
export function findNearestSpacingToken(px: number): string {
  const spacingTokens = getTokensByCategory('spacing');
  let closest = 'space.4';
  let minDiff = Infinity;

  for (const [name, token] of Object.entries(spacingTokens)) {
    const pixels = getSpacingPixels(name);
    if (pixels === null) continue;
    const diff = Math.abs(pixels - px);
    if (diff < minDiff) {
      minDiff = diff;
      closest = name;
    }
  }

  return closest;
}
