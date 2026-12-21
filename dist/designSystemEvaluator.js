import { getComponentLibraryByNeed } from './componentLibrary.js';
import { normalizeColor } from './elementChecks.js';
/** getPropertyValue requires kebab-case; accept camelCase everywhere. */
function readStyle(styles, prop) {
    return styles.getPropertyValue(prop.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`));
}
export class DesignSystemEvaluator {
    constructor(designSystem) {
        this.designSystem = designSystem;
    }
    /**
     * Audit a single DOM element against design system
     */
    auditElement(element, selector) {
        const computedStyles = element.ownerDocument.defaultView.getComputedStyle(element);
        const violations = [];
        const appliedTokens = [];
        // Check colors
        violations.push(...this.checkColors(element, computedStyles, appliedTokens));
        // Check spacing
        violations.push(...this.checkSpacing(element, computedStyles, appliedTokens));
        // Check radius
        violations.push(...this.checkRadius(element, computedStyles, appliedTokens));
        // Check typography
        violations.push(...this.checkTypography(element, computedStyles, appliedTokens));
        // Check motion/transitions
        violations.push(...this.checkMotion(element, computedStyles, appliedTokens));
        // Check shadows
        violations.push(...this.checkShadows(element, computedStyles, appliedTokens));
        // Get component suggestions
        const suggestions = this.suggestComponents(element, violations);
        // Calculate health score
        const score = Math.max(0, 100 - violations.filter(v => v.severity === 'error').length * 20 - violations.filter(v => v.severity === 'warning').length * 5);
        return {
            selector,
            tag: element.tagName.toLowerCase(),
            computedStyles: this.serializeStyles(computedStyles),
            appliedTokens: [...new Set(appliedTokens)],
            violations,
            score,
            suggestions
        };
    }
    checkColors(element, styles, appliedTokens) {
        const violations = [];
        const colorProps = ['color', 'background-color'];
        for (const edge of ['top', 'right', 'bottom', 'left']) {
            if (parseFloat(styles.getPropertyValue('border-' + edge + '-width')) > 0)
                colorProps.push('border-' + edge + '-color');
        }
        for (const prop of colorProps) {
            const value = readStyle(styles, prop);
            if (!value || value === 'transparent' || value === 'rgba(0, 0, 0, 0)')
                continue;
            if (prop.startsWith('border-') && violations.some(v => v.property?.startsWith('border-') && v.actual === value))
                continue;
            const tokenMatch = this.findMatchingToken(value, 'color');
            if (tokenMatch) {
                appliedTokens.push(tokenMatch);
            }
            else if (this.designSystem.enforceRules.banHardcodedColors && this.isHardcodedColor(value)) {
                violations.push({
                    type: 'color',
                    severity: 'info', property: prop, actual: value,
                    message: `${prop}: ${value} does not match a project color.`,
                    suggestion: 'Check the palette before adding a new token.'
                });
            }
        }
        return violations;
    }
    checkSpacing(element, styles, appliedTokens) {
        const violations = [];
        const spacingProps = ['margin', 'padding'];
        if (/flex|grid/.test(styles.display)) {
            if (styles.rowGap === styles.columnGap)
                spacingProps.push('gap');
            else
                spacingProps.push('row-gap', 'column-gap');
        }
        for (const prop of spacingProps) {
            const value = readStyle(styles, prop);
            if (!value)
                continue;
            const tokenMatch = this.findMatchingToken(value, 'space');
            if (tokenMatch) {
                appliedTokens.push(tokenMatch);
            }
            else if (this.designSystem.enforceRules.banArbitrarySpacing && !this.isTokenValue(value)) {
                const pixelValues = [...value.matchAll(/(-?\d+(?:\.\d+)?)px/g)]
                    .map((match) => Number(match[1])).filter(px => px > 0);
                for (const px of [...new Set(pixelValues)]) {
                    const nearest = this.findNearestSpacingToken(px);
                    if (!nearest || nearest.value === `${px}px`) {
                        if (nearest)
                            appliedTokens.push(nearest.name);
                        continue;
                    }
                    violations.push({
                        type: 'spacing', property: prop, actual: value, token: nearest.name,
                        replacement: Math.abs(px - parseFloat(nearest.value)) <= 4 ?
                            value.split(' ').map(v => v === px + 'px' ? nearest.value : v).join(' ') : undefined,
                        severity: 'warning',
                        message: `Arbitrary ${prop}: ${px}px. Use a design system spacing token.`,
                        suggestion: `Use ${nearest.name} (${nearest.value})`
                    });
                }
            }
        }
        return violations;
    }
    checkRadius(element, styles, appliedTokens) {
        const violations = [];
        const radiusValue = readStyle(styles, 'borderRadius');
        if (!radiusValue)
            return violations;
        const tokenMatch = this.findMatchingToken(radiusValue, 'radius');
        if (tokenMatch) {
            appliedTokens.push(tokenMatch);
        }
        else if (this.isNumericValue(radiusValue)) {
            const px = parseInt(radiusValue);
            if (px > 12 && element.className.includes('card')) {
                violations.push({
                    type: 'radius', property: 'border-radius', actual: radiusValue,
                    severity: 'info',
                    message: `Large border radius (${radiusValue}) on card. Cards typically use radius.8 or smaller.`,
                    suggestion: `Consider radius.8 (8px) for operational surfaces, or radius.16 (16px) for consumer surfaces`
                });
            }
        }
        return violations;
    }
    checkTypography(element, styles, appliedTokens) {
        const violations = [];
        const fontSize = readStyle(styles, 'fontSize');
        const fontFamily = readStyle(styles, 'fontFamily');
        const sizeToken = this.findMatchingToken(fontSize, 'typography');
        if (sizeToken)
            appliedTokens.push(sizeToken);
        // Check for viewport-scaled font sizes (bad practice)
        if (fontSize && fontSize.includes('vw')) {
            violations.push({
                type: 'typography',
                severity: 'error',
                message: `Viewport-scaled font size: ${fontSize}. Use stable type scales instead.`,
                suggestion: `Use design system typography tokens for consistent sizing`
            });
        }
        return violations;
    }
    checkMotion(element, styles, appliedTokens) {
        const violations = [];
        if (styles.transitionProperty === 'all' && parseFloat(styles.transitionDuration) > 0) {
            violations.push({
                type: 'motion',
                severity: 'warning',
                message: `transition: all detected. Animate transform and opacity instead.`,
                suggestion: `Use transition: transform 300ms ease, opacity 300ms ease`
            });
        }
        return violations;
    }
    checkShadows(element, styles, appliedTokens) {
        const violations = [];
        const shadow = readStyle(styles, 'boxShadow');
        if (shadow && shadow !== 'none') {
            const tokenMatch = this.findMatchingToken(shadow, 'shadow');
            if (tokenMatch) {
                appliedTokens.push(tokenMatch);
            }
            else if (this.designSystem.enforceRules.banRandomZIndex) {
                violations.push({
                    type: 'shadow', property: 'box-shadow', actual: shadow,
                    severity: 'warning',
                    message: `Non-token shadow: ${shadow}. Use design system shadow tokens.`,
                    suggestion: `Use a semantic shadow token like shadow.sm or shadow.lg`
                });
            }
        }
        return violations;
    }
    /**
     * Generate component library suggestions based on element type and violations
     */
    suggestComponents(element, violations) {
        const tag = element.tagName.toLowerCase();
        const className = element.className;
        const suggestions = [];
        // Map element type to common components
        const componentNeeds = {
            button: ['button', 'styled button', 'interactive'],
            input: ['form input', 'text field'],
            select: ['dropdown', 'select component'],
            table: ['data table', 'table component'],
            nav: ['navigation', 'menu'],
            form: ['form layout', 'form builder'],
            div: violations.some(v => v.type === 'motion') ? ['animated component', 'microinteraction'] : []
        };
        const needs = componentNeeds[tag] || [];
        for (const need of needs) {
            const candidates = getComponentLibraryByNeed(need);
            for (const candidate of candidates.slice(0, 2)) {
                suggestions.push({
                    library: candidate.npm ? candidate.name : candidate.name,
                    componentName: tag,
                    reason: `${need} - use ${candidate.name} for token-aware implementation`,
                    relevantTokens: this.extractRelevantTokens(violations),
                    previewUrl: candidate.url
                });
            }
        }
        return suggestions;
    }
    /**
     * Evaluate entire page/viewport
     */
    evaluateViewport(document = window.document) {
        const view = document.defaultView;
        const elements = Array.from(document.querySelectorAll('[class], button, input, select, textarea, form'))
            .filter((element) => {
            if (!(element instanceof view.HTMLElement))
                return false;
            if (element === document.documentElement || element === document.body)
                return false;
            if (element.closest('[data-design-ide]'))
                return false;
            const rect = element.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0 && rect.bottom >= 0 && rect.top <= view.innerHeight;
        })
            .slice(0, 300);
        const audits = [];
        const allViolations = [];
        let totalScore = 0;
        elements.forEach((el, idx) => {
            if (el instanceof view.HTMLElement) {
                const audit = this.auditElement(el, `element-${idx}`);
                audits.push(audit);
                allViolations.push(...audit.violations);
                totalScore += audit.score;
            }
        });
        const health = Math.round(totalScore / Math.max(1, audits.length));
        const tokenCoverage = Math.round((audits.filter((audit) => audit.appliedTokens.length > 0).length / Math.max(1, audits.length)) * 100);
        // Extract insights
        const insights = this.generateInsights(allViolations, audits);
        // Palette analysis
        const palette = this.analyzeColorPalette(document);
        return {
            health,
            tokenCoverage,
            violations: allViolations.slice(0, 20), // Top 20
            insights,
            recommendations: audits.flatMap(a => a.suggestions).slice(0, 5),
            palette
        };
    }
    analyzeColorPalette(document) {
        const view = document.defaultView;
        const colors = [];
        const elements = document.querySelectorAll('*');
        elements.forEach(el => {
            if (el instanceof view.HTMLElement && el !== document.documentElement && el !== document.body && !el.closest('[data-design-ide]')) {
                const color = view.getComputedStyle(el).color;
                const bg = view.getComputedStyle(el).backgroundColor;
                if (color && color !== 'rgb(0, 0, 0)')
                    colors.push(color);
                if (bg && bg !== 'transparent')
                    colors.push(bg);
            }
        });
        return {
            primary: [...new Set(colors)].slice(0, 3),
            semantic: this.extractSemanticColors(),
            missingTokens: this.findMissingTokens()
        };
    }
    extractSemanticColors() {
        return Object.values(this.designSystem.tokens)
            .filter(t => t.category === 'color' && t.tier === 'semantic')
            .map(t => t.value);
    }
    findMissingTokens() {
        const used = new Set();
        const tokens = Object.keys(this.designSystem.tokens);
        return tokens.filter(t => !used.has(t)).slice(0, 5);
    }
    generateInsights(violations, audits) {
        const insights = [];
        const errorCount = violations.filter(v => v.severity === 'error').length;
        const warningCount = violations.filter(v => v.severity === 'warning').length;
        if (errorCount > 0) {
            insights.push(`${errorCount} design system violations (errors). Audit color, spacing, and motion properties.`);
        }
        if (warningCount > 0) {
            insights.push(`${warningCount} potential improvements. Consider using more semantic tokens.`);
        }
        const avgScore = Math.round(audits.reduce((sum, a) => sum + a.score, 0) / audits.length);
        if (avgScore < 50) {
            insights.push('Design health is low. Focus on establishing a token-first workflow.');
        }
        else if (avgScore > 80) {
            insights.push('Strong design system compliance. Keep enforcing token usage.');
        }
        return insights;
    }
    findMatchingToken(value, category) {
        for (const [name, token] of Object.entries(this.designSystem.tokens)) {
            if (token.category === category && (token.value === value ||
                (category === 'color' && normalizeColor(token.value) === normalizeColor(value)))) {
                return name;
            }
        }
        return null;
    }
    isHardcodedColor(value) {
        return /^(rgb|#|hsl)/.test(value);
    }
    isTokenValue(value) {
        return /^var\(--/.test(value) || /^(space|color|radius)\./.test(value);
    }
    isNumericValue(value) {
        return /^\d+px?$/.test(value);
    }
    findNearestSpacingToken(px) {
        const candidates = Object.entries(this.designSystem.tokens)
            .filter(([, token]) => token.category === 'space')
            .map(([name, token]) => ({ name, value: token.value, px: Number.parseFloat(token.value) }))
            .filter((token) => Number.isFinite(token.px) && token.value.endsWith('px'));
        if (candidates.length === 0)
            return null;
        const nearest = candidates.reduce((previous, current) => Math.abs(current.px - px) < Math.abs(previous.px - px) ? current : previous);
        return { name: nearest.name, value: nearest.value };
    }
    extractRelevantTokens(violations) {
        const types = new Set(violations.map(v => v.type));
        return Array.from(types).slice(0, 3);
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
//# sourceMappingURL=designSystemEvaluator.js.map