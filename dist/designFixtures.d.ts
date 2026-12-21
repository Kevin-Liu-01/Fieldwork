export interface DesignFixture {
    id: string;
    title: string;
    source: string;
    url: string;
    kind: 'workflow' | 'interface' | 'motion' | 'typography' | 'system';
    tags: string[];
    use: string;
}
export declare function ideasFor(fixtures: DesignFixture[], element: HTMLElement | null): DesignFixture[];
/** Kevin-selected references. These are evaluation fixtures, not a generic inspiration feed. */
export declare const DESIGN_FIXTURES: DesignFixture[];
//# sourceMappingURL=designFixtures.d.ts.map