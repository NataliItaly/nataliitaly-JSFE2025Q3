import { authController } from "../auth/authController";
import { setIsAuthenticated } from "./authState";
import type { Message } from "../components/message";
import { notify } from './stateListeners';
import { displayErrorMessage } from "../utils/displayErrorMessage";

export interface User {
  id: string;
  login: string;
  password: string;
  isLogined: boolean;
  messages: Message[];
}

const STORAGE_KEY = "currentUser";

export function getUser(): User | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as User) : null;
}

export function setUser(user: User | null): void {
  if (user) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEY);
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
    displayErrorMessage('Failed to parse user from storage', err);
    return null;
  }
}

