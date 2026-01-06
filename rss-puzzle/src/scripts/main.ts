import { createInputGroup, createButtonElement, createElement } from "./utils/createElement.js";
import { StorageData, isLoggedIn, getUserData, renderUserGreeting, greetingMessage } from "./helpers/storage.js";
import { renderHeader } from "./renderElements/renderHeader.js";
import { renderStartScreen } from "./renderElements/renderStartScreen.js";
import { renderMainElement } from "./renderElements/renderMainElement.js";
import { renderLoginForm } from "./renderElements/renderLoginForm.js";
import { renderGameScreen } from "./renderElements/renderGameScreen.js";


document.addEventListener("DOMContentLoaded", () => {
  const header = renderHeader();
  const main = renderMainElement();
  const loginForm = renderLoginForm();
  const startScreen = renderStartScreen();
  const gameScreen = renderGameScreen();
  document.body.append(header, main, loginForm, startScreen, gameScreen);

  if (isLoggedIn()) {
    startScreen.classList.add('start_active');

    const headerMessage = header.querySelector('#header-greeting') as HTMLElement | null;
    if (headerMessage) {
      headerMessage.textContent = greetingMessage();
    }
  }
});
