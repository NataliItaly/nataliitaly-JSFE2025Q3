export interface WSMessage {
  type: string;
  payload: Record<string, any>;
}

export class WSClient {
  private socket: WebSocket | null = null;
  private url: string;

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
      console.log('Received:', data);
    });

    this.socket.addEventListener('close', () => {
      console.log('Disconnected from server');
    });

    this.socket.addEventListener('error', (err) => {
      console.error('WebSocket error:', err);
    });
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
