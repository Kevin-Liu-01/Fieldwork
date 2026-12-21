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
export interface UIElementAudit {
    selector: string;
    tag: string;
    issues: Issue[];
    suggestions: Suggestion[];
    score: number;
    timestamp: number;
}
export interface Issue {
    type: 'color' | 'spacing' | 'typography' | 'motion' | 'contrast' | 'sizing' | 'general';
    severity: 'error' | 'warning' | 'info';
    message: string;
    value?: string;
    suggestion: string;
    fixable?: boolean;
}
export interface Suggestion {
    title: string;
    description: string;
    source?: string;
    url?: string;
}
export declare class DesignSystemEvaluatorLite {
    private sigilTokens?;
    constructor(sigilTokens?: any | undefined);
    /**
     * Quick audit of a single element - fast feedback for interactive use
     */
    auditElement(element: HTMLElement, selector: string): UIElementAudit;
    private checkColors;
    private checkSpacing;
    private checkTypography;
    private checkMotion;
    private checkSizing;
    private checkContrast;
    private generateSuggestions;
}
/**
 * Helper: Get a list of high-signal component libraries to consider
 */
export declare const RECOMMENDED_COMPONENTS: {
    name: string;
    use: string;
    url: string;
}[];
//# sourceMappingURL=designSystemEvaluator-lite.d.ts.map