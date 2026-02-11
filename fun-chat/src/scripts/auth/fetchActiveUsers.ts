import { wsClient } from "../services/wsClient";
import type { UserActiveRequest, WSInboundMessage } from "./wsTypes";
import { getUser } from "../states/userState";
import { type ActiveUser} from "../states/activeUsersState";
import { displayErrorMessage } from "../utils/displayErrorMessage";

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
      if (message.type === 'ERROR') {
        wsClient.off(handler);
        displayErrorMessage('Failed to fetch active users', message.payload.error);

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