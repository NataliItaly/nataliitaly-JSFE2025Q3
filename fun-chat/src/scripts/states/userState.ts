import { authController } from "../auth/authController";
import { setIsAuthenticated } from "./authState";
import type { Message } from "../components/message";
import { notify } from './stateListeners';

export interface User {
  id: string;
  login: string;
  password: string;
  isLogined: boolean;
  messages: Message[];
}

let user: User | null = null;

export function getUser() {
  const raw = localStorage.getItem('currentUser');
  if (raw) return JSON.parse(raw);
  else return null;
}

export function setUser(val: User | null) {
  user = val;
  if (val) {
    localStorage.setItem('currentUser', JSON.stringify(val));
  } else {
    localStorage.removeItem('currentUser');
  }
  notify();
}

export async function loadUserFromStorage(): Promise<User | null> {
  const saved = localStorage.getItem('currentUser');
  if (!saved) {
    setUser(null);
    setIsAuthenticated(false);
    return null;
  }

  try {
    const savedUser: User = JSON.parse(saved);
    setUser(savedUser)
    setIsAuthenticated(savedUser.isLogined);

    if (savedUser.password) {
      await authController.login(savedUser.login, savedUser.password);
    } else {
      setIsAuthenticated(false);
    }
    return savedUser;
  } catch(err) {
    console.error('Failed to parse user from storage', err);
    localStorage.removeItem('currentUser');
    setUser(null);
    setIsAuthenticated(false);
    return null;
  }
}

