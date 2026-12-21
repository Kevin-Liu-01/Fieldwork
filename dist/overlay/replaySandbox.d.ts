import type { ReplayState } from './replayState.js';
import type { ReplayPage } from '../protocol.js';
export declare function runnable(program: string): boolean;
export declare function replayBase(page: ReplayPage): string;
export declare function sandboxDocument(page: ReplayPage): string;
export declare function scriptUpdate(state: ReplayState, page: ReplayPage, reset: boolean): {
    html: string;
    base: string;
    styles: string;
    program: string;
    x: number;
    y: number;
    reset: boolean;
};
//# sourceMappingURL=replaySandbox.d.ts.map