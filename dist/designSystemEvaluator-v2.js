/**
 * Design System Evaluator v2 - Sigil-aware
 *
 * Validates UI elements against Kevin's actual Sigil token system (519 tokens, 33 categories)
 * with three-layer architecture and taste enforcement rules from the wiki.
 *
 * Source: wiki/design/design-system.md, wiki/design/sigil-token-architecture.md,
 * wiki/design/taste-enforcement.md
 */
import { SIGIL_TOKENS, getTokensByCategory, findNearestSpacingToken } from './sigil-tokens.js';
// Helper to convert camelCase to kebab-case
function readStyle(styles, prop) {
    const kebab = prop.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
    return styles.getPropertyValue(kebab).trim();
}
// Check if value is a hardcoded color (not a CSS variable or keyword)
function isHardcodedColor(value) {
    if (!value)
        return false;
    // Allow CSS variables, keywords, and transparent
    if (value.startsWith('var(') || value === 'transparent' || value === 'inherit' || value === 'currentColor') {
        return false;
    }
    // Match hex, rgb, hsl, oklch
    return /^(#|rgb|hsl|okl)/i.test(value);
}
// Find matching Sigil token by value
function findMatchingToken(value, category) {
    const tokens = getTokensByCategory(category);
    // Exact match
    for (const [name, token] of Object.entries(tokens)) {
        if (token.value === value)
            return name;
    }
    // For colors, do perceptual matching
    if (category === 'color') {
        for (const [name, token] of Object.entries(tokens)) {
            // Simple RGB match (normalize whitespace)
            if (normalizeColor(token.value) === normalizeColor(value)) {
                return name;
            }
        }
    }
    return null;
}
function normalizeColor(color) {
    return color.replace(/\s+/g, '').toLowerCase();
}
// Check if value uses only token-based sizing
function isTokenValue(value) {
    return value.startsWith('var(') || !value.includes('px');
}
export class DesignSystemEvaluator {
    constructor(designSystem) {
        this.designSystem = designSystem || {
            enforceRules: {
                banHardcodedColors: true,
                banArbitrarySpacing: true,
                banRandomZIndex: true,
                banViewportScaledFonts: true,
                banViewportTransition: true,
                requireLoadingStates: false,
                requireErrorStates: false,
            }
        };
    }
    /**
     * Audit a single DOM element against Sigil design system
     */
    auditElement(element, selector) {
        const computedStyles = window.getComputedStyle(element);
        const violations = [];
        const appliedTokens = [];
        const coverage = {
            colors: 0,
            spacing: 0,
            radius: 0,
            typography: 0,
            motion: 0,
            overall: 0
        };
        // Audit each category
        violations.push(...this.auditColors(element, computedStyles, appliedTokens));
        violations.push(...this.auditSpacing(element, computedStyles, appliedTokens));
        violations.push(...this.auditRadius(element, computedStyles, appliedTokens));
        violations.push(...this.auditTypography(element, computedStyles, appliedTokens));
        violations.push(...this.auditMotion(element, computedStyles, appliedTokens));
        violations.push(...this.auditShadows(element, computedStyles, appliedTokens));
        violations.push(...this.auditTasteEnforcement(element));
        // Calculate token coverage
        coverage.colors = appliedTokens.filter(t => t.startsWith('color.')).length;
        coverage.spacing = appliedTokens.filter(t => t.startsWith('space.')).length;
        coverage.radius = appliedTokens.filter(t => t.startsWith('radius.')).length;
        coverage.typography = appliedTokens.filter(t => t.startsWith('typography.')).length;
        coverage.motion = appliedTokens.filter(t => t.startsWith('motion.')).length;
        coverage.overall = appliedTokens.length > 0 ? Math.min(100, (appliedTokens.length / 5) * 100) : 0;
        // Calculate health score
        const errorCount = violations.filter(v => v.severity === 'error').length;
        const warningCount = violations.filter(v => v.severity === 'warning').length;
        const score = Math.max(0, 100 - errorCount * 20 - warningCount * 5);
        // Get component suggestions
        const suggestions = this.suggestComponents(element, violations);
        return {
            selector,
            tag: element.tagName.toLowerCase(),
            computedStyles: this.serializeStyles(computedStyles),
            appliedTokens,
            violations,
            score,
            suggestions,
            tokenCoverage: coverage
        };
    }
    auditColors(element, styles, appliedTokens) {
        const violations = [];
        const colorProps = ['color', 'backgroundColor', 'borderColor', 'outlineColor'];
        for (const prop of colorProps) {
            const value = readStyle(styles, prop);
            if (!value || value === 'transparent' || value === 'rgba(0, 0, 0, 0)')
                continue;
            const tokenMatch = findMatchingToken(value, 'color');
            if (tokenMatch) {
                appliedTokens.push(tokenMatch);
            }
            else if (this.designSystem.enforceRules.banHardcodedColors && isHardcodedColor(value)) {
                violations.push({
                    type: 'color',
                    severity: 'error',
                    message: `Hardcoded color: ${value}. Use Sigil tokens from color.* category.`,
                    suggestion: 'Map to semantic token like color.text.primary, color.surface.page, or color.accent',
                    rule: 'taste-enforcement: banHardcodedColors'
                });
            }
        }
        return violations;
    }
    auditSpacing(element, styles, appliedTokens) {
        const violations = [];
        const spacingProps = ['margin', 'marginTop', 'marginRight', 'marginBottom', 'marginLeft', 'padding', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'gap', 'width', 'height'];
        for (const prop of spacingProps) {
            const value = readStyle(styles, prop);
            if (!value || value === 'auto' || value === '0' || value === '0px')
                continue;
            const tokenMatch = findMatchingToken(value, 'spacing');
            if (tokenMatch) {
                appliedTokens.push(tokenMatch);
            }
            else if (this.designSystem.enforceRules.banArbitrarySpacing && !isTokenValue(value)) {
                const pxMatch = value.match(/^(\d+)px$/);
                if (pxMatch) {
                    const px = parseInt(pxMatch[1]);
                    const nearest = findNearestSpacingToken(px);
                    const nearestToken = SIGIL_TOKENS[nearest];
                    violations.push({
                        type: 'spacing',
                        severity: 'warning',
                        message: `Arbitrary spacing: ${value}. Use Sigil spacing ladder (4, 8, 12, 16, 24, 32, 48, 64, 80, 96).`,
                        suggestion: `Use ${nearest} (${nearestToken?.value || 'unknown'})`,
                        rule: 'design-system: spacing-ladder'
                    });
                }
            }
        }
        return violations;
    }
    auditRadius(element, styles, appliedTokens) {
        const violations = [];
        const radiusValue = readStyle(styles, 'borderRadius');
        if (!radiusValue || radiusValue === '0' || radiusValue === '0px')
            return violations;
        const tokenMatch = findMatchingToken(radiusValue, 'radius');
        if (tokenMatch) {
            appliedTokens.push(tokenMatch);
        }
        else {
            const pxMatch = radiusValue.match(/^(\d+)px$/);
            if (pxMatch) {
                const px = parseInt(pxMatch[1]);
                // Wiki rule: 8px or less unless system says otherwise
                if (px > 24) {
                    violations.push({
                        type: 'radius',
                        severity: 'info',
                        message: `Large border radius (${radiusValue}). Operational surfaces typically use 8px or less.`,
                        suggestion: `Use radius.base (8px), radius.lg (12px), or radius.pill (24px)`,
                        rule: 'design-system: radius-rules'
                    });
                }
            }
        }
        return violations;
    }
    auditTypography(element, styles, appliedTokens) {
        const violations = [];
        const fontSize = readStyle(styles, 'fontSize');
        const fontFamily = readStyle(styles, 'fontFamily');
        // Check font family (should use Inter from rsms/inter, not Google Fonts)
        if (fontFamily && fontFamily.includes('Google')) {
            violations.push({
                type: 'typography',
                severity: 'warning',
                message: 'Font sourced from Google Fonts. Inter should come from rsms/inter.inter.css or inter-ui npm package.',
                suggestion: 'Update to official Inter source: https://rsms.me/inter/inter.css or import from inter-ui',
                rule: 'design-system: inter-font-source'
            });
        }
        // Check for viewport-scaled font sizes (bad practice)
        if (fontSize && (fontSize.includes('vw') || fontSize.includes('vh'))) {
            violations.push({
                type: 'typography',
                severity: 'error',
                message: `Viewport-scaled font size: ${fontSize}. Use stable type scales per wiki rules.`,
                suggestion: 'Use typography.size.* tokens: xs (12px), sm (13px), base (14px), lg (16px), xl (18px)',
                rule: 'design-system: no-viewport-fonts'
            });
        }
        // Check for vague font sizes
        if (fontSize && /^\d+\.\d+px$/.test(fontSize)) {
            violations.push({
                type: 'typography',
                severity: 'info',
                message: `Sub-pixel font size: ${fontSize}. Consider rounding to pixel boundary.`,
                suggestion: 'Use typographic scale tokens instead of arbitrary sizes'
            });
        }
        return violations;
    }
    auditMotion(element, styles, appliedTokens) {
        const violations = [];
        const transition = readStyle(styles, 'transition');
        const animation = readStyle(styles, 'animation');
        // Ban transition: all
        if (transition && transition.includes('all')) {
            violations.push({
                type: 'motion',
                severity: 'warning',
                message: 'transition: all detected. Only animate transform and opacity.',
                suggestion: 'Use: transition: transform 160ms ease, opacity 160ms ease',
                rule: 'design-system: motion-rules'
            });
        }
        // Check motion duration against wiki rules (100ms for control feedback, 300ms for transitions)
        if (transition) {
            const durationMatch = transition.match(/(\d+)ms/);
            if (durationMatch) {
                const duration = parseInt(durationMatch[1]);
                if (duration > 0 && duration < 100) {
                    violations.push({
                        type: 'motion',
                        severity: 'info',
                        message: `Very fast motion: ${duration}ms. Control feedback typically uses 100ms or higher.`,
                        suggestion: 'Use motion.duration.fast (100ms), .base (160ms), .slow (240ms), or .transition (300ms)'
                    });
                }
                if (duration > 500) {
                    violations.push({
                        type: 'motion',
                        severity: 'info',
                        message: `Slow transition: ${duration}ms. Most transitions should complete under 300ms.`,
                        suggestion: 'Consider reducing to 300ms or lower unless choreography requires longer duration'
                    });
                }
            }
        }
        // Check for reduced-motion compliance
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!prefersReduced && (transition || animation)) {
            appliedTokens.push('motion.applied');
        }
        return violations;
    }
    auditShadows(element, styles, appliedTokens) {
        const violations = [];
        const shadow = readStyle(styles, 'boxShadow');
        if (!shadow || shadow === 'none')
            return violations;
        const tokenMatch = findMatchingToken(shadow, 'shadow');
        if (tokenMatch) {
            appliedTokens.push(tokenMatch);
        }
        else if (this.designSystem.enforceRules.banRandomZIndex) {
            violations.push({
                type: 'shadow',
                severity: 'warning',
                message: `Non-token shadow: ${shadow}. Use Sigil shadow tokens.`,
                suggestion: 'Use shadow.sm, shadow.base, or shadow.lg'
            });
        }
        return violations;
    }
    /**
     * Taste enforcement checks per wiki/design/taste-enforcement.md
     */
    auditTasteEnforcement(element) {
        const violations = [];
        const text = element.textContent?.trim() || '';
        // Ban Lorem Ipsum
        if (text.toLowerCase().includes('lorem ipsum')) {
            violations.push({
                type: 'content',
                severity: 'error',
                message: 'Lorem ipsum detected. Use real content or meaningful placeholders.',
                suggestion: 'Replace with actual content or semantic placeholder text',
                rule: 'taste-enforcement: no-lorem-ipsum'
            });
        }
        // Ban generic marketing copy
        const bannedWords = ['elevate', 'unleash', 'frictionless', 'next-gen', 'transform your workflow', 'seamless'];
        const lowerText = text.toLowerCase();
        for (const word of bannedWords) {
            if (lowerText.includes(word)) {
                violations.push({
                    type: 'content',
                    severity: 'info',
                    message: `Generic copy detected: "${word}". Use specific, action-oriented language.`,
                    suggestion: 'Replace with concrete value or benefit',
                    rule: 'taste-enforcement: avoid-generic-copy'
                });
            }
        }
        // Check for pure black or white hardcoding in classes/styles
        const styles = window.getComputedStyle(element);
        const bg = readStyle(styles, 'backgroundColor');
        const fg = readStyle(styles, 'color');
        if (bg === 'rgb(0, 0, 0)' || bg === '#000000') {
            violations.push({
                type: 'color',
                severity: 'warning',
                message: 'Pure black (#000) used as background. Use off-black from palette instead.',
                suggestion: 'Use color.gray.950 or darker semantic token',
                rule: 'taste-enforcement: no-pure-black'
            });
        }
        if (fg === 'rgb(255, 255, 255)' || fg === '#ffffff') {
            violations.push({
                type: 'color',
                severity: 'warning',
                message: 'Pure white (#fff) used as text. Use off-white from palette instead.',
                suggestion: 'Use color.gray.50 or lighter semantic token',
                rule: 'taste-enforcement: no-pure-white'
            });
        }
        return violations;
    }
    suggestComponents(element, violations) {
        const suggestions = [];
        const tag = element.tagName.toLowerCase();
        // Map element types to component library suggestions per wiki routing order
        const suggestions_map = {
            button: [
                {
                    name: 'Button',
                    source: 'Radix UI',
                    url: 'https://www.radix-ui.com/docs/primitives/components/button',
                    category: 'primitive',
                    reason: 'Accessible headless button primitive',
                    states: ['default', 'hover', 'active', 'disabled', 'loading']
                },
                {
                    name: 'Button',
                    source: 'shadcn/ui',
                    url: 'https://ui.shadcn.com/docs/components/button',
                    category: 'component',
                    reason: 'shadcn implementation with Tailwind',
                    states: ['default', 'hover', 'active', 'disabled', 'variant:secondary', 'variant:destructive']
                },
                {
                    name: 'Button',
                    source: 'Blocks.so',
                    url: 'https://blocks.so/',
                    category: 'block',
                    reason: 'Ready-made button variants',
                    states: ['default', 'hover', 'active', 'disabled']
                }
            ],
            input: [
                {
                    name: 'Input',
                    source: 'Radix UI',
                    url: 'https://www.radix-ui.com/docs/primitives/components/input',
                    category: 'primitive',
                    reason: 'Accessible input primitive',
                    states: ['default', 'focus', 'disabled', 'error']
                },
                {
                    name: 'Input',
                    source: 'shadcn/ui',
                    url: 'https://ui.shadcn.com/docs/components/input',
                    category: 'component',
                    reason: 'shadcn input with form integration',
                    states: ['default', 'focus', 'disabled', 'error', 'placeholder']
                }
            ],
            dialog: [
                {
                    name: 'Dialog',
                    source: 'Radix UI',
                    url: 'https://www.radix-ui.com/docs/primitives/components/dialog',
                    category: 'primitive',
                    reason: 'Headless dialog/modal with focus management',
                    states: ['open', 'closed', 'overlay']
                },
                {
                    name: 'Dialog',
                    source: 'shadcn/ui',
                    url: 'https://ui.shadcn.com/docs/components/dialog',
                    category: 'component',
                    reason: 'Full featured dialog',
                    states: ['open', 'closed', 'overlay', 'drawer-variant']
                }
            ]
        };
        if (tag in suggestions_map) {
            suggestions.push(...suggestions_map[tag]);
        }
        // Add suggestions based on violations
        if (violations.some(v => v.type === 'color')) {
            suggestions.push({
                name: 'Color Tokens Guide',
                source: 'Kevin Wiki',
                url: 'https://github.com/kevinliu/kevin-wiki/blob/main/wiki/design/design-system.md#color',
                category: 'reference',
                reason: 'Review Sigil color token system and palette rules',
                states: ['semantic-layer', 'primitive-layer']
            });
        }
        return suggestions.slice(0, 5); // Limit to 5 suggestions
    }
    serializeStyles(styles) {
        const result = {};
        for (let i = 0; i < styles.length; i++) {
            const prop = styles[i];
            result[prop] = styles.getPropertyValue(prop);
        }
        return result;
    }
}
//# sourceMappingURL=designSystemEvaluator-v2.js.map