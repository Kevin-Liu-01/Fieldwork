export type FieldworkCapabilityKind = 'skill' | 'tool' | 'workflow' | 'script';
export type FieldworkCapabilityStage = 'build' | 'motion' | 'improve' | 'verify' | 'artifact';
export type FieldworkCapabilityStatus = 'native' | 'installed' | 'reference' | 'planned';
export interface FieldworkCapabilitySource {
    label: string;
    url: string;
}
/**
 * An executable design capability, compiled from Kevin-Wiki skills plus the
 * X/Discord evidence that materially changes the Fieldwork workflow.
 */
export interface FieldworkCapability {
    id: string;
    name: string;
    kind: FieldworkCapabilityKind;
    stage: FieldworkCapabilityStage;
    status: FieldworkCapabilityStatus;
    invocation: string;
    description: string;
    agentInstruction: string;
    outputs: string[];
    tags: string[];
    sources: FieldworkCapabilitySource[];
}
/**
 * Curated execution surface rather than an indiscriminate tool dump. Each row
 * owns a distinct job or proof artifact in the Fieldwork design loop.
 */
export declare const FIELDWORK_CAPABILITIES: FieldworkCapability[];
export declare function getFieldworkCapability(id: string): FieldworkCapability | undefined;
export declare function getFieldworkCapabilities(ids: string[]): FieldworkCapability[];
export declare function formatCapabilitiesForAgent(ids: string[]): string;
//# sourceMappingURL=fieldworkCapabilities.d.ts.map