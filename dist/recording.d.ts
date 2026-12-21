import type { InkEvent, ReplayEvent, Recording, ReplayPage, ServerMessage } from './protocol.js';
export declare const stamp: () => number;
export declare class Recorder {
    private events;
    private bytes;
    private frames;
    private incomplete;
    private lastImage;
    private lastPage;
    private scripts;
    hasSources(): boolean;
    script(file: string, text: string): void;
    reset(): void;
    add(event: ReplayEvent): void;
    agent(event: ServerMessage): void;
    ink(events?: InkEvent[]): void;
    page(at: number, page: ReplayPage): true | undefined;
    frame(at: number, image: string): void;
    snapshot(finalImage: string): Recording;
}
//# sourceMappingURL=recording.d.ts.map