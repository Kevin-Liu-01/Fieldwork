import type { Recording, ReplayPage } from '../protocol.js';
import type { Stroke } from './marks.js';
import type { AgentProvider } from '../agentAdapter.js';
declare function initial(): {
    strokes: Stroke[];
    redo: Stroke[];
    active: Stroke | undefined;
    image: string;
    file: string;
    text: string;
    cursor: number;
    status: string;
    raw: string;
    before: string | undefined;
    page: ReplayPage | undefined;
    css: Map<string, string>;
    markup: string;
    inline: string;
    program: string;
    preview: string;
    scriptPreview: string;
    chat: {
        prompt: string;
        reply: string;
        provider: AgentProvider;
    }[];
};
export type ReplayState = ReturnType<typeof initial>;
export declare function playRecording(recording: Recording): (at: number) => {
    index: number;
    page: ReplayPage | undefined;
    program: string;
    strokes: Stroke[];
    redo: Stroke[];
    active: Stroke | undefined;
    image: string;
    file: string;
    text: string;
    cursor: number;
    status: string;
    raw: string;
    before: string | undefined;
    css: Map<string, string>;
    markup: string;
    inline: string;
    preview: string;
    scriptPreview: string;
    chat: {
        prompt: string;
        reply: string;
        provider: AgentProvider;
    }[];
};
export {};
//# sourceMappingURL=replayState.d.ts.map