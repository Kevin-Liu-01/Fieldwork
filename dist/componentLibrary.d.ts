import { ComponentLibrary } from './types.js';
export interface ComponentLibraryEntry {
    name: string;
    url: string;
    bestFor: string[];
    categories: ('animated' | 'blocks' | 'dashboard' | 'chart' | 'effect' | 'motion' | 'form' | 'icon' | 'ai-native' | 'shader')[];
    framework: string;
    license: string;
    npm?: string;
    description: string;
    designSystemFit: 'high' | 'medium' | 'low';
}
export declare const COMPONENT_LIBRARY_INDEX: Record<string, ComponentLibraryEntry>;
export declare const COMPONENT_CATEGORIES: {
    foundation: ComponentLibrary[];
    blocks: ComponentLibrary[];
    animated: ComponentLibrary[];
    motion: ComponentLibrary[];
    data: ComponentLibrary[];
    effects: string[];
    'ai-native': ComponentLibrary[];
    craft: ComponentLibrary[];
};
export declare function getComponentLibraryByNeed(need: string): ComponentLibraryEntry[];
export declare function getComponentsByCategory(category: string): ComponentLibraryEntry[];
//# sourceMappingURL=componentLibrary.d.ts.map