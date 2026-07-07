/**
 * Design System Evaluator (Lite)
 *
 * Lightweight evaluator that works standalone OR optionally integrates with Sigil tokens.
 * - No external dependencies (evaluator works on plain DOM)
 * - Sigil tokens are optional enhancement
 * - Generates practical suggestions without enforcing a full token system
 * - Fast feedback for interactive use
 *
 * Use case: Works out of the box, can be enhanced with Sigil if available
 */
function readStyle(styles, prop) {
    const kebab = prop.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
    return styles.getPropertyValue(kebab).trim();
}
function isHardcodedColor(value) {
    if (!value || value === 'transparent' || value === 'inherit' || value === 'currentColor') {
        return false;
    }
    return /^(#|rgb|hsl|okl)/i.test(value);
}
function parseColor(color) {
    const hex = color.match(/#([0-9a-f]{6})/i);
    if (hex) {
        const num = parseInt(hex[1], 16);
        return {
            r: (num >> 16) & 255,
            g: (num >> 8) & 255,
            b: num & 255,
        };
    }
    const rgb = color.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
    if (rgb) {
        return {
            r: parseInt(rgb[1]),
            g: parseInt(rgb[2]),
            b: parseInt(rgb[3]),
        };
    }
    return null;
}
function getContrast(fg, bg) {
    const fgColor = parseColor(fg) || { r: 0, g: 0, b: 0 };
    const bgColor = parseColor(bg) || { r: 255, g: 255, b: 255 };
    const getLuminance = (c) => {
        const [r, g, b] = [c.r, c.g, c.b].map((v) => {
            v = v / 255;
            return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const lum1 = getLuminance(fgColor);
    const lum2 = getLuminance(bgColor);
    const lighter = Math.max(lum1, lum2);
    const darker = Math.min(lum1, lum2);
    return (lighter + 0.05) / (darker + 0.05);
}
export class DesignSystemEvaluatorLite {
    constructor(sigilTokens) {
        this.sigilTokens = sigilTokens;
    }
    /**
     * Quick audit of a single element - fast feedback for interactive use
     */
    auditElement(element, selector) {
        const issues = [];
        const suggestions = [];
        const styles = window.getComputedStyle(element);
        const timestamp = Date.now();
        // Check colors
        issues.push(...this.checkColors(element, styles));
        // Check spacing
        issues.push(...this.checkSpacing(element, styles));
        // Check typography
        issues.push(...this.checkTypography(element, styles));
        // Check motion
        issues.push(...this.checkMotion(element, styles));
        // Check sizing
        issues.push(...this.checkSizing(element, styles));
        // Check contrast
        issues.push(...this.checkContrast(element, styles));
        // Generate suggestions based on element type
        suggestions.push(...this.generateSuggestions(element));
        // Calculate score
        const errorCount = issues.filter(i => i.severity === 'error').length;
        const warningCount = issues.filter(i => i.severity === 'warning').length;
        const score = Math.max(0, 100 - errorCount * 15 - warningCount * 5);
        return {
            selector,
            tag: element.tagName.toLowerCase(),
            issues,
            suggestions,
            score,
            timestamp,
        };
    }
    checkColors(element, styles) {
        const issues = [];
        const colorProps = ['color', 'backgroundColor', 'borderColor'];
        for (const prop of colorProps) {
            const value = readStyle(styles, prop);
            if (!value || value === 'transparent')
                continue;
            // Check if hardcoded
            if (isHardcodedColor(value) && !value.includes('var(')) {
                issues.push({
                    type: 'color',
                    severity: 'warning',
                    message: `Hardcoded ${prop}: ${value}`,
                    value,
                    suggestion: 'Consider using CSS variables or design tokens for colors',
                    fixable: true,
                });
            }
            // Check for pure black/white
            if (value === 'rgb(0, 0, 0)' || value === '#000000') {
                issues.push({
                    type: 'color',
                    severity: 'info',
                    message: 'Pure black detected',
                    value,
                    suggestion: 'Try a softer near-black like #1a1815 for less visual harshness',
                });
            }
            if (value === 'rgb(255, 255, 255)' || value === '#ffffff') {
                issues.push({
                    type: 'color',
                    severity: 'info',
                    message: 'Pure white detected',
                    value,
                    suggestion: 'Try a softer off-white like #f8f6f3 for reduced eye strain',
                });
            }
        }
        return issues;
    }
    checkSpacing(element, styles) {
        const issues = [];
        const spacingProps = ['margin', 'padding', 'gap'];
        const ladder = [4, 8, 12, 16, 24, 32, 48, 64, 80, 96];
        for (const prop of spacingProps) {
            const value = readStyle(styles, prop);
            if (!value || value === '0px')
                continue;
            const match = value.match(/^(\d+)px$/);
            if (match) {
                const px = parseInt(match[1]);
                const isOnLadder = ladder.includes(px);
                if (!isOnLadder) {
                    const nearest = ladder.reduce((prev, curr) => Math.abs(curr - px) < Math.abs(prev - px) ? curr : prev);
                    issues.push({
                        type: 'spacing',
                        severity: 'info',
                        message: `Arbitrary spacing: ${px}px`,
                        value,
                        suggestion: `Consider using ${nearest}px instead (part of design spacing ladder)`,
                        fixable: true,
                    });
                }
            }
        }
        return issues;
    }
    checkTypography(element, styles) {
        const issues = [];
        const fontSize = readStyle(styles, 'fontSize');
        if (fontSize && (fontSize.includes('vw') || fontSize.includes('vh'))) {
            issues.push({
                type: 'typography',
                severity: 'error',
                message: `Viewport-scaled font: ${fontSize}`,
                value: fontSize,
                suggestion: 'Use fixed pixel sizes or rem units instead of viewport units',
            });
        }
        return issues;
    }
    checkMotion(element, styles) {
        const issues = [];
        const transition = readStyle(styles, 'transition');
        if (transition && transition.includes('all')) {
            issues.push({
                type: 'motion',
                severity: 'warning',
                message: 'transition: all detected',
                value: transition,
                suggestion: 'Only animate transform and opacity for better performance',
                fixable: true,
            });
        }
        return issues;
    }
    checkSizing(element, styles) {
        const issues = [];
        const width = readStyle(styles, 'width');
        const height = readStyle(styles, 'height');
        if (width && width.includes('vw')) {
            issues.push({
                type: 'sizing',
                severity: 'info',
                message: 'Viewport-width sizing may cause reflow',
                value: width,
                suggestion: 'Consider using percentage or max-width instead',
            });
        }
        return issues;
    }
    checkContrast(element, styles) {
        const issues = [];
        const fg = readStyle(styles, 'color');
        const bg = readStyle(styles, 'backgroundColor');
        if (fg && bg && isHardcodedColor(fg) && isHardcodedColor(bg)) {
            const contrast = getContrast(fg, bg);
            if (contrast < 4.5) {
                issues.push({
                    type: 'contrast',
                    severity: 'error',
                    message: `Low contrast ratio: ${contrast.toFixed(1)}:1`,
                    value: `${fg} on ${bg}`,
                    suggestion: 'Aim for at least 4.5:1 contrast ratio for readability (WCAG AA)',
                });
            }
            else if (contrast < 7) {
                issues.push({
                    type: 'contrast',
                    severity: 'info',
                    message: `Good but not enhanced contrast: ${contrast.toFixed(1)}:1`,
                    value: `${fg} on ${bg}`,
                    suggestion: 'Consider increasing to 7:1 for enhanced readability (WCAG AAA)',
                });
            }
        }
        return issues;
    }
    generateSuggestions(element) {
        const suggestions = [];
        const tag = element.tagName.toLowerCase();
        // Component-based suggestions from your bookmarks
        if (['input', 'select', 'textarea'].includes(tag)) {
            suggestions.push({
                title: 'Input Component Polishing',
                description: 'Consider using input-otp for OTP fields or enhanced input states',
                source: 'input-otp',
                url: 'https://input-otp.rodz.dev/',
            });
        }
        if (tag === 'button') {
            suggestions.push({
                title: 'Button States',
                description: 'Ensure loading, disabled, and active states are clearly visible',
                source: 'Interface Micro-Polish',
            });
        }
        if (tag === 'table' || element.querySelector('table')) {
            suggestions.push({
                title: 'Table Density',
                description: 'Use 48px rows and compact stat cards for SaaS dashboards',
                source: 'Dashboard Design System',
            });
        }
        if (tag === 'form' || element.querySelectorAll('input').length > 0) {
            suggestions.push({
                title: 'Form Patterns',
                description: 'Consider displaying character limits and validation feedback clearly',
                source: 'Interface Micro-Polish',
            });
        }
        // Generic suggestions
        suggestions.push({
            title: 'Motion Review',
            description: 'Check that animations complete within 300ms and respect prefers-reduced-motion',
            source: 'Design System',
        });
        return suggestions.slice(0, 3); // Limit to 3 suggestions
    }
}
/**
 * Helper: Get a list of high-signal component libraries to consider
 */
export const RECOMMENDED_COMPONENTS = [
    {
        name: 'NumberFlow',
        use: 'Animated number transitions and counters',
        url: 'https://number-flow.barvian.me/',
    },
    {
        name: 'input-otp',
        use: 'OTP input fields with great UX',
        url: 'https://input-otp.rodz.dev/',
    },
    {
        name: 'Liveline',
        use: 'Real-time presence and activity indicators',
        url: 'https://benji.org/liveline',
    },
    {
        name: 'Leva',
        use: 'Inspector/control panel for real-time adjustments',
        url: 'https://leva.pmnd.rs/',
    },
    {
        name: 'cmdk',
        use: 'Command palette / autocomplete interface',
        url: 'https://github.com/dip/cmdk',
    },
    {
        name: 'Virtuoso',
        use: 'Virtual scrolling for large lists',
        url: 'https://virtuoso.dev/',
    },
    {
        name: 'dnd kit',
        use: 'Drag-and-drop primitives',
        url: 'https://dndkit.com/',
    },
    {
        name: 'Sonner',
        use: 'Toast notifications with great animations',
        url: 'https://sonner.emilkowal.ski/',
    },
];
//# sourceMappingURL=designSystemEvaluator-lite.js.map