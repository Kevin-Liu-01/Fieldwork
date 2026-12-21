import { DesignSystemConfig, UIElementAudit, DesignSystemEvaluationResult } from './types.js';
export declare class DesignSystemEvaluator {
    private designSystem;
    constructor(designSystem: DesignSystemConfig);
    /**
     * Audit a single DOM element against design system
     */
    auditElement(element: HTMLElement, selector: string): UIElementAudit;
    private checkColors;
    private checkSpacing;
    private checkRadius;
    private checkTypography;
    private checkMotion;
    private checkShadows;
    /**
     * Generate component library suggestions based on element type and violations
     */
    private suggestComponents;
    /**
     * Evaluate entire page/viewport
     */
    evaluateViewport(document?: Document): DesignSystemEvaluationResult;
    private analyzeColorPalette;
    private extractSemanticColors;
    private findMissingTokens;
    private generateInsights;
    private findMatchingToken;
    private isHardcodedColor;
    private isTokenValue;
    private isNumericValue;
    private findNearestSpacingToken;
    private extractRelevantTokens;
    private serializeStyles;
}
//# sourceMappingURL=designSystemEvaluator.d.ts.map