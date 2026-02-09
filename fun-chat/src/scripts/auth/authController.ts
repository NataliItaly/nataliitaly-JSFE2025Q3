import { wsClient } from '../services/wsClient';
import type { LoginCredentials, UserLoginRequest, UserLogoutRequest, WSInboundMessage } from './wsTypes';
import { getIsAuthenticated, setIsAuthenticated } from '../states/authState';
import { type User, getUser, setUser } from '../states/userState';
import { renderApp } from '../utils/renderApp';
import { setUsers, getUsers } from '../states/usersState';
import { authUserToUser } from '../utils/userMapper';
import {notify} from '../states/stateListeners';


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
          message.payload.user.login === login) {
          const userData = message.payload.user;
          const users = getUsers();

          let user = users.find(u => u.login === login && u.password === password);
          if (!user) {
            user = {
              id: userData.login,//crypto.randomUUID(),
              ...userData,
              messages: []
            }
            users.push(user);
          }
          sessionStorage.setItem('currentUserId', user.id);
          setUser(user);
          setUsers(users);
          setIsAuthenticated(true);
          console.log('auth right after set', getIsAuthenticated());

          localStorage.setItem('currentUser', JSON.stringify(userData));
          notify();

          wsClient.off(handler);
          resolve();
        }

        if (message.type === 'USER_EXTERNAL_LOGIN') {
          const currentUser = getUser();
          if (currentUser?.login === message.payload.user.login) {
            return; // it's me
          }

          const users = getUsers();
          if (!users.some(u => u.login === message.payload.user.login)) {
            const user = authUserToUser(message.payload.user);
            setUsers([...users, user]);
          }
          console.log('Another user login', message.payload.user.login);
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
      const requestId = crypto.randomUUID();        const request: UserLogoutRequest = {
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

        if (message.type === 'USER_LOGOUT' &&
          message.payload.user.login === login) {  // && message.payload.user.isLogined === false
          localStorage.removeItem('currentUser');
          setIsAuthenticated(false);
          setUser(null);
          notify();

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
