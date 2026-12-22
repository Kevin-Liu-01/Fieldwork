import type { ClientComponent, ClientMessage, InkEvent } from '../protocol.js';
import { type Stroke } from './marks.js';
type Untimed<T> = T extends InkEvent ? Omit<T, 'at'> : never;
export declare class CanvasRecorder {
    private send;
    private key;
    components: ClientComponent[];
    private ink;
    private frames;
    private pending;
    private active;
    private generation;
    constructor(send: (event: ClientMessage) => void, key: string);
    private track;
    reconnect(busy: boolean): void;
    reset(): void;
    beginDrawing(): void;
    mark(event: Untimed<InkEvent>): void;
    project(strokes: Stroke[], page: Document): void;
    prepare(image: Promise<string | null>, strokes: Stroke[], page: Document): void;
    submit(sendToAgent: boolean): InkEvent[] | undefined;
    chat(page: Document): void;
    private enqueue;
    capture(page: Document, force?: boolean): void;
    flush(): Promise<void>;
    watch(page: Document): (() => void) | undefined;
}
export {};
//# sourceMappingURL=recordCanvas.d.ts.map