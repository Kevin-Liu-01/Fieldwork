import type { ClientComponent, ReplayPage } from '../protocol.js';
import type { ReplayState } from './replayState.js';
export declare function captureReplayPage(page: Document, candidates?: ClientComponent[]): ReplayPage | undefined;
export declare function parseReplayPage(html: string): Document;
export declare function streamingCSS(text: string, cursor: number, before: string): string;
export declare function visualUpdate(s: ReplayState, page: ReplayPage): {
    page: ReplayPage;
    css: [string, string][];
    markup: string;
    inline: string;
};
export declare function renderPage(doc: Document, update: ReturnType<typeof visualUpdate>, reset: boolean): void;
//# sourceMappingURL=replayPage.d.ts.map