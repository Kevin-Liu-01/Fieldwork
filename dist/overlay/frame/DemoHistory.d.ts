import React from 'react';
import type { EditorBuffer } from '../sourceEditor.js';
import type { VersionRecord } from '../../protocol.js';
import type { Viewport } from './viewport.js';
export type VersionStep = {
    prompt: string;
    drawing?: string;
    change: string;
    files: string[];
    code: string;
    commit?: string;
};
export type DemoHistory = {
    active: string;
    steps: Record<string, VersionStep[]>;
    initialReplay?: VersionRecord;
    Replay: React.ComponentType<{
        version: VersionRecord;
        close: () => void;
        edit: () => void;
    }>;
    load(id: string, buffer?: EditorBuffer): EditorBuffer;
    mount(doc: Document): void;
    capture(buffer: EditorBuffer | undefined, viewport: Viewport, page: Document): void;
    viewport(id: string): Viewport | undefined;
};
export declare function DemoSteps({ version, steps, expanded }: {
    version: VersionRecord;
    steps: VersionStep[];
    expanded: boolean;
}): React.JSX.Element;
export declare function DemoVersion({ version, index, active, onLoad }: {
    version: VersionRecord;
    index: number;
    active: boolean;
    onLoad: () => void;
}): React.JSX.Element;
//# sourceMappingURL=DemoHistory.d.ts.map