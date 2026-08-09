import type { WSInboundMessage } from "../auth/wsTypes";
import { displayErrorMessage } from "../utils/displayErrorMessage";

export interface WSMessage {
  type: string;
  payload: Record<string, unknown>; // In web sockets  payload can be any object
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
        this.isConnected = true;
        resolve();
      });

      this.socket.addEventListener('message', (event: MessageEvent) => {
        const data = JSON.parse(event.data);
        this.handlers.forEach(h => h(data));
      });

      this.socket.addEventListener('close', () => {
        this.isConnected = false;
      });

      this.socket.addEventListener('error', (err) => {
        console.error('WebSocket error:', err);
        displayErrorMessage('WebSocket error:', err);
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

  send<T>(data: T): void {
    if (this.isConnected) {
      this.socket?.send(JSON.stringify(data));
    } else {
      console.warn('WebSocket not open yet, cannot send message');
      displayErrorMessage('WebSocket not open yet, cannot send message. Please reload the page');
    }
  }

  close(): void {
    this.socket?.close();
  }

}

export const wsClient = new WSClient('ws://localhost:4000');
wsClient.connect();
