import { wsClient } from '../services/wsClient';
import type { WSMessageType, WSBaseMessage, LoginCredentials, AuthUser, ErrorPayload, UserLoginRequest, UserLogoutRequest, UserExternalLoginMessage, ErrorMessage, WSMessage, WSOutboundMessage, WSInboundMessage } from './wsTypes';
import { getIsAuthenticated, setIsAuthenticated } from '../states/authState';
import { setUser } from '../states/userState';
import { renderPage } from '../utils/renderPage';
import { mainPage } from '../pages/mainPage';
import  {loginPage} from "../pages/loginPage";
import { renderApp } from '../utils/renderApp';


class AuthController {
  private credentials: LoginCredentials | null = null;

  async login(login: string, password: string): Promise<void> {
    this.credentials = {login, password};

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
        console.log('message type', message.type)
        if (message.type === 'ERROR' && message.id === requestId) {
          wsClient.off(handler);
          reject(new Error(message.payload.error || 'Login error'));
          return;
        }

        if (message.type === 'USER_LOGIN' &&
          message.id === requestId &&
          message.payload.user.login === login &&
          message.payload.user.isLogined === true) {
          const userData = message.payload.user;
          setUser(userData);
          setIsAuthenticated(true);
          console.log('auth right after set', getIsAuthenticated()); // 👈

          localStorage.setItem('currentUser', JSON.stringify(userData));
          renderApp();

          wsClient.off(handler);
          resolve();
        }

        if (message.type === 'USER_EXTERNAL_LOGIN') {
          console.log('Другой пользователь вошёл', message.payload.user.login);
        }
      };
        wsClient.onMessage(handler);
        wsClient.send(request);
      });
  };

  async logout(): Promise<void> {
    if (!this.credentials) return;
    const { login, password } = this.credentials;
    // sending USER_LOGOUT
    this.credentials = null;

    return new Promise((resolve, reject) => {
      const requestId = crypto.randomUUID();
      const request: UserLogoutRequest = {
        id: requestId,
        type: 'USER_LOGOUT',
        payload: {
          user: { login, password },
        },
      };

      const handler = (message: WSInboundMessage) => {
        if (message.type === 'ERROR' && message.id === requestId) {
          wsClient.off(handler);
          reject(new Error(message.payload.error));
          return;
        }

        if (message.type === 'USER_EXTERNAL_LOGOUT' &&
          message.payload.user.login === login &&
          message.payload.user.isLogined === false) {
          setUser(null);
          localStorage.removeItem('currentUser');
          //renderPage(loginPage());
          setIsAuthenticated(false);
          renderApp();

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
