import { createElement } from "../utils/createElement.js";

export interface StorageData {
  firstName: string;
  surname: string;
}

export const isLoggedIn = (): boolean => Boolean(localStorage.getItem('formData'));

export function getUserData (): StorageData | null {
  const savedData = localStorage.getItem('formData');
  if (!savedData) return null;

  try {
    return JSON.parse(savedData) as StorageData;
  } catch {
    return null;
  }
}

export function renderUserGreeting() {
  let message: string = greetingMessage();
  const headerNav = document.getElementById('header-nav') as HTMLElement | null;

  if (headerNav) {
    if (!document.getElementById('user-greeting')) {
      const userGreeting = createElement({tag: 'p', className: 'header__greeting', id: 'user-greeting', text: message});
      headerNav.append(userGreeting);
    }
  }
}

export function greetingMessage(): string {
  return getUserData() ? (() => {
    return `Welcome ${getUserData()?.firstName} ${getUserData()?.surname}!`;
  })() : '';
}