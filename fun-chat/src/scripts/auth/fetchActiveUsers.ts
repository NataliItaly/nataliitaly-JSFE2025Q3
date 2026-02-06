import { wsClient } from "../services/wsClient";
import type { AuthUser, UserActiveRequest, WSInboundMessage } from "./wsTypes";
import { getUser } from "../states/userState";

export interface ActiveUser {
  login: string;
  isOnline: boolean;
  unread: number;
}

export const mockUsers: ActiveUser[] = [
  { login: 'Alice', isOnline: true, unread: 2 },
  { login: 'Bob', isOnline: false, unread: 0 },
];

export async function fetchActiveUsers(): Promise<ActiveUser[]> {
  await wsClient.connect();
  return new Promise((resolve, reject) => {
    const requestId = crypto.randomUUID();
    const request: UserActiveRequest = {
      id: requestId,
      type: 'USER_ACTIVE',
      payload: null
    };

    const handler = (message: WSInboundMessage) => {
      console.log(message)
      if (message.type === 'ERROR') {
        wsClient.off(handler);
        reject(new Error(message.payload.error  || 'Failed to fetch active users'));
        return;
      }

      if (message.type === 'USER_ACTIVE') {
        wsClient.off(handler);
        const users = message.payload.users.filter(u => u.login !== getUser()?.login).map(u => ({
          login: u.login,
          isOnline: true,
          unread: 0
        }));
        resolve(users);
      }
    }

    wsClient.onMessage(handler);
    wsClient.send(request);
  });
}