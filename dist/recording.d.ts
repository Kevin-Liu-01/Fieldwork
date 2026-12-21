import type { InkEvent, ReplayEvent, Recording, ServerMessage } from './protocol.js';
export declare const stamp: () => number;
export declare class Recorder {
    private events;
    private bytes;
    private frames;
    private incomplete;
    private lastImage;
    reset(): void;
    add(event: ReplayEvent): void;
    agent(event: ServerMessage): void;
    ink(events?: InkEvent[]): void;
    frame(at: number, image: string): void;
    snapshot(finalImage: string): Recording;
}
//# sourceMappingURL=recording.d.ts.map