/**
 * Component Library Sources - Routing per wiki/design/component-library-sources.md
 *
 * Default routing order:
 * 1. Radix UI / Base UI (behavior primitives)
 * 2. shadcn/ui + local components (owned app components)
 * 3. Blocks.so + shadcn registries (registry blocks)
 * 4. Kevin-special sources (Skiper, Cult, Chanh Dai, Evil Charts, React Bits, Shaders)
 * 5. Effects and motion libraries
 *
 * Agent use: Pick ONE source per component family. Avoid mixing many libraries.
 */
export interface ComponentLibrary {
    name: string;
    category: 'primitive' | 'component' | 'block' | 'effect' | 'chart' | 'reference';
    tier: number;
    url: string;
    description: string;
    bestFor: string[];
    dependencies: string[];
    license: string;
    icon?: string;
}
export declare const COMPONENT_LIBRARIES: ComponentLibrary[];
/**
 * Get component library suggestions by component type
 */
export declare function getComponentLibrariesFor(componentType: string): ComponentLibrary[];
/**
 * Get libraries by category and tier
 */
export declare function getComponentLibrariesByTier(tier: number): ComponentLibrary[];
/**
 * Get all libraries sorted by tier (default routing order)
 */
export declare function getComponentLibrariesByDefaultOrder(): ComponentLibrary[];
/**
 * Find library by name
 */
export declare function findComponentLibrary(name: string): ComponentLibrary | undefined;
/**
 * Get recommended library for a specific UI need
 */
export declare function getRecommendedLibrary(need: string): ComponentLibrary | null;
export declare const COMPONENT_LIBRARY_INDEX: ComponentLibrary[];
export declare function getComponentLibraryByNeed(need: string): ComponentLibrary | null;
//# sourceMappingURL=componentLibrary-v2.d.ts.map