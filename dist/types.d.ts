export interface TokenDefinition {
    name: string;
    value: string;
    category: 'color' | 'space' | 'radius' | 'typography' | 'motion' | 'shadow' | 'border';
    tier: 'primitive' | 'semantic' | 'component';
    description?: string;
    references?: string[];
}
export interface DesignSystemConfig {
    name: string;
    version: string;
    tokens: Record<string, TokenDefinition>;
    presets: Record<string, Record<string, string>>;
    enforceRules: {
        banHardcodedColors: boolean;
        banArbitrarySpacing: boolean;
        banRandomZIndex: boolean;
        requireTokenDocumentation: boolean;
    };
}
export interface UIElementAudit {
    selector: string;
    tag: string;
    computedStyles: Record<string, string>;
    appliedTokens: string[];
    violations: AuditViolation[];
    score: number;
    suggestions: ComponentSuggestion[];
}
export interface AuditViolation {
    property?: string;
    actual?: string;
    replacement?: string;
    token?: string;
    type: 'color' | 'spacing' | 'radius' | 'typography' | 'motion' | 'shadow';
    severity: 'error' | 'warning' | 'info';
    message: string;
    suggestion?: string;
}
export interface ComponentSuggestion {
    library: ComponentLibrary;
    componentName: string;
    reason: string;
    relevantTokens: string[];
    previewUrl?: string;
}
export declare enum ComponentLibrary {
    RADIX = "radix-ui",
    SHADCN = "shadcn-ui",
    BASE = "base-ui",
    BLOCKS_SO = "blocks.so",
    CRAFTER = "crafter-elements",
    ORIGIN = "origin-ui",
    MAGIC = "magic-ui",
    TAILWIND_PLUS = "tailwind-plus",
    CHANHDAI = "chanhdai",
    SKIPER = "skiper-ui",
    CULT = "cult-ui",
    EVILCHARTS = "evilcharts",
    REACT_BITS = "react-bits",
    FANCY = "fancy-components",
    MOTION_PRIMITIVES = "motion-primitives",
    FRAMER_MOTION = "framer-motion",
    GSAP = "gsap",
    ANIME = "anime.js",
    SHADERS = "shaders.com",
    PAPER_SHADERS = "paper-shaders",
    HEROICONS = "heroicons",
    LUCIDE = "lucide-react",
    FEATHER = "feather-icons"
}
export interface UIStateSnapshot {
    id: string;
    timestamp: number;
    name: string;
    description?: string;
    url: string;
    screenshot: string;
    dom: string;
    computedStyles: Record<string, Record<string, string>>;
    auditResults: UIElementAudit[];
    tags: string[];
}
export interface DrawingAnnotation {
    id: string;
    type: 'freehand' | 'rectangle' | 'arrow' | 'text';
    points: [number, number][];
    color: string;
    strokeWidth: number;
    opacity: number;
    timestamp: number;
}
export interface DrawingSnapshot {
    id: string;
    baseScreenshot: string;
    annotations: DrawingAnnotation[];
    timestamp: number;
}
export interface AgentInstruction {
    type: 'implement' | 'evaluate' | 'suggest' | 'iterate';
    target: 'element' | 'component' | 'layout' | 'motion';
    reasoning: string;
    context: {
        selectedElement?: string;
        currentState?: UIStateSnapshot;
        violatedRules?: AuditViolation[];
        suggestedComponents?: ComponentSuggestion[];
    };
}
export interface DesignIDEState {
    sessionId: string;
    currentUrl: string;
    snapshots: UIStateSnapshot[];
    drawings: DrawingSnapshot[];
    selectedElement?: string;
    designSystem: DesignSystemConfig;
    agentConnected: boolean;
    agentMessages: Array<{
        role: 'user' | 'assistant';
        content: string;
        timestamp: number;
    }>;
}
export interface DesignSystemEvaluationResult {
    health: number;
    tokenCoverage: number;
    violations: AuditViolation[];
    insights: string[];
    recommendations: ComponentSuggestion[];
    palette?: {
        primary: string[];
        semantic: string[];
        missingTokens: string[];
    };
}
//# sourceMappingURL=types.d.ts.map