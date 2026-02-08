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
  private connectedPromise: Promise<void> | null = null;
  private isConnected = false;

  constructor(url: string) {
    this.url = url;
  }

  connect(): Promise<void> {
    if (this.connectedPromise) return this.connectedPromise;

    this.connectedPromise = new Promise((resolve, reject) => {
      this.socket = new WebSocket(this.url);

      this.socket.addEventListener('open', () => {
        console.log('Connected to server');
        this.isConnected = true;
        resolve();
      });

      this.socket.addEventListener('message', (event: MessageEvent) => {
        const data = JSON.parse(event.data);
        this.handlers.forEach(h => h(data));
        console.log('Received:', data.payload.user);
      });

      this.socket.addEventListener('close', () => {
        console.log('Disconnected from server');
        this.isConnected = false;
      });

      this.socket.addEventListener('error', (err) => {
        console.error('WebSocket error:', err);
        reject(err);
      });
    });

    return this.connectedPromise;
  }

  onMessage(handler: MessageHandler): void {
    this.handlers.push(handler);
  }

  off(handler: MessageHandler): void {
    this.handlers = this.handlers.filter(h => h !== handler);
  }

  send(data: Record<string, any>): void {
    /* if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(data));
    } */
    if (this.isConnected) {
      this.socket?.send(JSON.stringify(data));
    } else {
      console.warn('WebSocket not open yet, cannot send message');
    }
  }

  close(): void {
    this.socket?.close();
  }

}

export const wsClient = new WSClient('ws://localhost:4000');
wsClient.connect();
