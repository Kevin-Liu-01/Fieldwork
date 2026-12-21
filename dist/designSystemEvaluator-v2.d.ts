/**
 * Design System Evaluator v2 - Sigil-aware
 *
 * Validates UI elements against Kevin's actual Sigil token system (519 tokens, 33 categories)
 * with three-layer architecture and taste enforcement rules from the wiki.
 *
 * Source: wiki/design/design-system.md, wiki/design/sigil-token-architecture.md,
 * wiki/design/taste-enforcement.md
 */
export interface UIElementAudit {
    selector: string;
    tag: string;
    computedStyles: Record<string, string>;
    appliedTokens: string[];
    violations: AuditViolation[];
    score: number;
    suggestions: ComponentSuggestion[];
    tokenCoverage: {
        colors: number;
        spacing: number;
        radius: number;
        typography: number;
        motion: number;
        overall: number;
    };
}
export interface AuditViolation {
    type: 'color' | 'spacing' | 'radius' | 'typography' | 'motion' | 'shadow' | 'content' | 'layout';
    severity: 'error' | 'warning' | 'info';
    message: string;
    suggestion: string;
    rule?: string;
}
export interface ComponentSuggestion {
    name: string;
    source: string;
    url: string;
    category: string;
    reason: string;
    states: string[];
}
export interface DesignSystemConfig {
    enforceRules: {
        banHardcodedColors: boolean;
        banArbitrarySpacing: boolean;
        banRandomZIndex: boolean;
        banViewportScaledFonts: boolean;
        banViewportTransition: boolean;
        requireLoadingStates: boolean;
        requireErrorStates: boolean;
    };
}
export declare class DesignSystemEvaluator {
    private designSystem;
    constructor(designSystem?: DesignSystemConfig);
    /**
     * Audit a single DOM element against Sigil design system
     */
    auditElement(element: HTMLElement, selector: string): UIElementAudit;
    private auditColors;
    private auditSpacing;
    private auditRadius;
    private auditTypography;
    private auditMotion;
    private auditShadows;
    /**
     * Taste enforcement checks per wiki/design/taste-enforcement.md
     */
    private auditTasteEnforcement;
    private suggestComponents;
    private serializeStyles;
}
//# sourceMappingURL=designSystemEvaluator-v2.d.ts.map