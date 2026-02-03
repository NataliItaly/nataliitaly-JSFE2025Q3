import { wsClient } from '../services/wsClient';
import type { UserLoginRequest } from './authTypes';

class AuthController {
  private lastLoginRequestId: string | null = null;

  constructor() {
    wsClient.onMessage(this.handleMessage);
  }

  login(login: string, password: string) {
    this.lastLoginRequestId = crypto.randomUUID();

    const request: UserLoginRequest = {
      id: this.lastLoginRequestId,
      type: 'USER_LOGIN',
      payload: {
        user: { login, password },
      },
    };

    wsClient.send(request);
  }

  private handleMessage = (message: any) => {
    if (message.id !== this.lastLoginRequestId) return;

    if (message.type === 'ERROR') {
      console.error(message.payload.error);
      return;
    }

    if (message.type === 'USER_LOGIN') {
      if (message.payload.user.isLogined) {
        console.log('Login success');
      }
    }
  };
}

export const authController = new AuthController();
