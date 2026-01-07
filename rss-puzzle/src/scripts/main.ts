import { isLoggedIn, greetingMessage } from "./helpers/storage.js";
import { renderHeader } from "./renderElements/renderHeader.js";
import { renderStartScreen } from "./renderElements/renderStartScreen.js";
import { renderMainElement } from "./renderElements/renderMainElement.js";
import { renderInitScreen } from "./renderElements/renderInitScreen.js";
import { renderLoginForm } from "./renderElements/renderLoginForm.js";
import { renderGameScreen } from "./renderElements/renderGameScreen.js";


document.addEventListener("DOMContentLoaded", () => {
  const header = renderHeader();
  const main = renderMainElement();
  const loginForm = renderLoginForm();
  const initScreen = renderInitScreen();
  const startScreen = renderStartScreen();
  const gameScreen = renderGameScreen();
  main.append(loginForm, initScreen, startScreen, gameScreen);
  document.body.append(header, main);

  if (isLoggedIn()) {
    startScreen.classList.add('start_active');

    const headerMessage = header.querySelector('#header-greeting') as HTMLElement | null;
    if (headerMessage) {
      headerMessage.textContent = greetingMessage();
    }
  } else {
    initScreen.classList.add('init_active');
  }
});
