import { wsClient } from '../services/wsClient';
import type { WSMessageType, WSBaseMessage, LoginCredentials, AuthUser, ErrorPayload, UserLoginRequest, UserExternalLoginMessage, ErrorMessage, WSMessage, WSOutboundMessage, WSInboundMessage } from './wsTypes';
import { getIsAuthenticated, setIsAuthenticated } from '../states/authState';
import { setUser } from '../states/userState';
import { renderPage } from '../utils/renderPage';
import { mainPage } from '../pages/mainPage';


class AuthController {
  login(login: string, password: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const requestId = crypto.randomUUID();
      const request: UserLoginRequest = {
        id: requestId,
        type: 'USER_LOGIN',
        payload: {
          user: { login, password },
        },
      };

      const handler = (message: WSInboundMessage) => {
        if (message.type === 'ERROR' && message.id === requestId) {
          wsClient.off(handler);
          reject(new Error(message.payload.error || 'Login error'));
          return;
        }

        if (message.type === 'USER_EXTERNAL_LOGIN' &&
          message.payload.user.login === login &&
          message.payload.user.isLogined === true) {
          const userData = message.payload.user;
          setUser(userData);
          localStorage.setItem('currentUser', JSON.stringify(userData));
          renderPage(mainPage());
          setIsAuthenticated(true);
          wsClient.off(handler);
          resolve();
        }
      };
        wsClient.onMessage(handler);
        wsClient.send(request);
      });
    };
  }

export const authController = new AuthController();
