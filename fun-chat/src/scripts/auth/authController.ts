import { wsClient } from '../services/wsClient';
import type { UserLoginRequest } from './authTypes';
import { getIsAuthenticated, setIsAuthenticated } from '../states/authState';

class AuthController {
  private lastLoginRequestId: string | null = null;

  constructor() {
    //wsClient.onMessage(this.handleMessage);
  }

  login(login: string, password: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.lastLoginRequestId = crypto.randomUUID();
      const request: UserLoginRequest = {
        id: this.lastLoginRequestId,
        type: 'USER_LOGIN',
        payload: {
          user: { login, password },
        },
      };

       const handler = (message: any) => {
        if (message.id !== this.lastLoginRequestId) return;

        if (message.type === 'ERROR') {
          wsClient.off(handler);
          reject(new Error(message.payload.error || 'Ошибка входа'));
          return;
        }

        if (message.type === 'USER_LOGIN') {
          if (message.payload.user.isLogined) {
            setIsAuthenticated(true);
            wsClient.off(handler);
            resolve();
          } else {
            wsClient.off(handler);
            reject(new Error('Wrong login or password'));
          }
        }
      };
      wsClient.onMessage(handler);
      wsClient.send(request);
      });
    };
  }

export const authController = new AuthController();
