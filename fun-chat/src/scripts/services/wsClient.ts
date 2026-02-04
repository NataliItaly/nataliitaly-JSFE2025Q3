import { setIsAuthenticated } from "../states/authState";
import { setUser } from "../states/userState";
import type { WSOutboundMessage, WSInboundMessage } from "../auth/wsTypes";

export interface WSMessage {
  type: string;
  payload: Record<string, any>;
}
export interface WSClient {
  send(message: WSOutboundMessage): void;
  onMessage(handler: MessageHandler): void;
  off(handler: MessageHandler): void;
}

export type MessageHandler = (message: WSInboundMessage) => void;

export class WSClient {
  private socket: WebSocket | null = null;
  private url: string;
  private handlers: MessageHandler[] = [];

  constructor(url: string) {
    this.url = url;
  }

  connect(): void {
    this.socket = new WebSocket(this.url);

    this.socket.addEventListener('open', () => {
      console.log('Connected to server');
    });

    this.socket.addEventListener('message', (event: MessageEvent) => {
      const data = JSON.parse(event.data);
      this.handlers.forEach(h => h(data));
      setIsAuthenticated(true);
      setUser(data.payload.user);
      console.log('Received:', data.payload.user);
    });

    this.socket.addEventListener('close', () => {
      console.log('Disconnected from server');
    });

    this.socket.addEventListener('error', (err) => {
      console.error('WebSocket error:', err);
    });
  }

  onMessage(handler: MessageHandler): void {
    this.handlers.push(handler);
  }

  off(handler: MessageHandler): void {
    this.handlers = this.handlers.filter(h => h !== handler);
  }

  send(data: Record<string, any>): void {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(data));
    }
  }

  close(): void {
    this.socket?.close();
  }
}

export const wsClient = new WSClient('ws://localhost:4000');
wsClient.connect();
