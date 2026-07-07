import type { ClientMessage, ServerMessage } from '../protocol.js';
export type ConnectionState = 'connecting' | 'open' | 'closed';
type Listener = (msg: ServerMessage) => void;
type StateListener = (state: ConnectionState) => void;
export declare class OverlayClient {
    private readonly port;
    private ws;
    private listeners;
    private stateListeners;
    private queue;
    private reconnectDelay;
    private closedByUser;
    constructor(port: number);
    get state(): ConnectionState;
    connect(): void;
    private open;
    send(msg: ClientMessage): void;
    onMessage(listener: Listener): () => void;
    onStateChange(listener: StateListener): () => void;
    close(): void;
    private emitState;
}
export {};
//# sourceMappingURL=client.d.ts.map