import type { Recording } from '../protocol.js';
import type { Stroke } from './marks.js';
import type { AgentProvider } from '../agentAdapter.js';
declare function initial(): {
    strokes: Stroke[];
    redo: Stroke[];
    active: Stroke | undefined;
    image: string;
    previous: string;
    frameAt: number;
    file: string;
    text: string;
    cursor: number;
    status: string;
    raw: string;
    before: string | undefined;
    chat: {
        prompt: string;
        reply: string;
        provider: AgentProvider;
    }[];
};
export type ReplayState = ReturnType<typeof initial>;
export declare function playRecording(recording: Recording): (at: number) => {
    index: number;
    strokes: Stroke[];
    redo: Stroke[];
    active: Stroke | undefined;
    image: string;
    previous: string;
    frameAt: number;
    file: string;
    text: string;
    cursor: number;
    status: string;
    raw: string;
    before: string | undefined;
    chat: {
        prompt: string;
        reply: string;
        provider: AgentProvider;
    }[];
};
export {};
//# sourceMappingURL=replayState.d.ts.map