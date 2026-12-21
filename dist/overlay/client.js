// Browser-side WebSocket client for the Design IDE daemon.
// Auto-reconnects, queues messages while disconnected, dispatches typed events.
export class OverlayClient {
    constructor(port) {
        this.port = port;
        this.ws = null;
        this.listeners = new Set();
        this.stateListeners = new Set();
        this.queue = [];
        this.reconnectDelay = 500;
        this.closedByUser = false;
    }
    get state() {
        if (!this.ws)
            return 'closed';
        if (this.ws.readyState === WebSocket.OPEN)
            return 'open';
        if (this.ws.readyState === WebSocket.CONNECTING)
            return 'connecting';
        return 'closed';
    }
    connect() {
        this.closedByUser = false;
        this.open();
    }
    open() {
        if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING))
            return;
        this.emitState('connecting');
        const ws = new WebSocket(`ws://127.0.0.1:${this.port}/ws`);
        this.ws = ws;
        ws.onopen = () => {
            this.reconnectDelay = 500;
            this.emitState('open');
            for (const msg of this.queue.splice(0))
                ws.send(JSON.stringify(msg));
        };
        ws.onmessage = (event) => {
            let msg;
            try {
                msg = JSON.parse(event.data);
            }
            catch {
                return;
            }
            for (const listener of this.listeners)
                listener(msg);
        };
        ws.onclose = () => {
            this.emitState('closed');
            if (!this.closedByUser) {
                setTimeout(() => this.open(), this.reconnectDelay);
                this.reconnectDelay = Math.min(this.reconnectDelay * 2, 10000);
            }
        };
        ws.onerror = () => ws.close();
    }
    send(msg) {
        if (this.ws?.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(msg));
        }
        else {
            this.queue.push(msg);
        }
    }
    onMessage(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }
    onStateChange(listener) {
        this.stateListeners.add(listener);
        return () => this.stateListeners.delete(listener);
    }
    close() {
        this.closedByUser = true;
        this.ws?.close();
    }
    emitState(state) {
        for (const listener of this.stateListeners)
            listener(state);
    }
}
//# sourceMappingURL=client.js.map