// Browser-side WebSocket client for the Design IDE daemon.
// Auto-reconnects, queues messages while disconnected, dispatches typed events.

import type { ClientMessage, ServerMessage } from '../protocol.js';

export type ConnectionState = 'connecting' | 'open' | 'closed';

type Listener = (msg: ServerMessage) => void;
type StateListener = (state: ConnectionState) => void;

export class OverlayClient {
  private ws: WebSocket | null = null;
  private listeners = new Set<Listener>();
  private stateListeners = new Set<StateListener>();
  private queue: ClientMessage[] = [];
  private reconnectDelay = 500;
  private closedByUser = false;

  constructor(private readonly port: number) {}

  get state(): ConnectionState {
    if (!this.ws) return 'closed';
    if (this.ws.readyState === WebSocket.OPEN) return 'open';
    if (this.ws.readyState === WebSocket.CONNECTING) return 'connecting';
    return 'closed';
  }

  connect(): void {
    this.closedByUser = false;
    this.open();
  }

  private open(): void {
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) return;
    this.emitState('connecting');
    const ws = new WebSocket(`ws://localhost:${this.port}/ws`);
    this.ws = ws;

    ws.onopen = () => {
      this.reconnectDelay = 500;
      this.emitState('open');
      for (const msg of this.queue.splice(0)) ws.send(JSON.stringify(msg));
    };

    ws.onmessage = (event) => {
      let msg: ServerMessage;
      try {
        msg = JSON.parse(event.data);
      } catch {
        return;
      }
      for (const listener of this.listeners) listener(msg);
    };

    ws.onclose = () => {
      this.emitState('closed');
      if (!this.closedByUser) {
        setTimeout(() => this.open(), this.reconnectDelay);
        this.reconnectDelay = Math.min(this.reconnectDelay * 2, 10_000);
      }
    };

    ws.onerror = () => ws.close();
  }

  send(msg: ClientMessage): void {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(msg));
    } else {
      this.queue.push(msg);
    }
  }

  onMessage(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  onStateChange(listener: StateListener): () => void {
    this.stateListeners.add(listener);
    return () => this.stateListeners.delete(listener);
  }

  close(): void {
    this.closedByUser = true;
    this.ws?.close();
  }

  private emitState(state: ConnectionState): void {
    for (const listener of this.stateListeners) listener(state);
  }
}
