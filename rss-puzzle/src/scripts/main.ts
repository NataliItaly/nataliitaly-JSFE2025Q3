import { createInputGroup, createButtonElement, createElement } from "./createElement.js";
import { StorageData, isLoggedIn, getUserData, renderUserGreeting, greetingMessage } from "./storage.js";
import { renderHeader } from "./renderHeader.js";
import { renderStartScreen } from "./renderStartScreen.js";
import { renderMainElement } from "./renderMainElement.js";
import { renderLoginForm } from "./renderLoginForm.js";


document.addEventListener("DOMContentLoaded", () => {
  const header = renderHeader();
  const main = renderMainElement();
  const loginForm = renderLoginForm();
  const startScreen = renderStartScreen();
  document.body.append(header, main, loginForm, startScreen);

  if (isLoggedIn()) {
    startScreen.classList.add('start_active');

    const headerMessage = header.querySelector('#header-greeting') as HTMLElement | null;
    if (headerMessage) {
      headerMessage.textContent = greetingMessage();
    }
    /* const startScreen = renderStartScreen();
    const mainEl = document.querySelector('.main') as HTMLElement | null;
    if (mainEl) {
      mainEl.append(startScreen);
    } */
  }
});
