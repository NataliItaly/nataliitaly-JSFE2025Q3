import { createElement } from '../utils/createElement';

export interface StorageData {
  firstName: string;
  surname: string;
}

export const isLoggedIn = (): boolean =>
  Boolean(localStorage.getItem('formData'));

export function getStorageData(val: string) {
  const savedData = localStorage.getItem(val);
  if (!savedData) return null;

  try {
    return JSON.parse(savedData); // as StorageData;
  } catch {
    return null;
  }
}

export function getUserData(): StorageData | null {
  return getStorageData('formData');
}

export function greetingMessage(): string {
  return getUserData()
    ? (() => `Welcome ${getUserData()?.firstName} ${getUserData()?.surname}!`)()
    : '';
}

export function renderUserGreeting() {
  const message: string = greetingMessage();
  const headerNav = document.getElementById('header-nav') as HTMLElement;

  if (headerNav) {
    if (!document.getElementById('user-greeting')) {
      const userGreeting = createElement({
        tag: 'p',
        className: 'header__greeting',
        id: 'user-greeting',
        text: message,
      });
      headerNav.append(userGreeting);
    }
  }
}
