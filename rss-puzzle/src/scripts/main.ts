import { isLoggedIn, greetingMessage } from "./helpers/storage";
import { renderHeader } from "./renderElements/renderHeader";
import { renderStartScreen } from "./renderElements/renderStartScreen";
import { renderMainElement } from "./renderElements/renderMainElement";
import { renderInitScreen } from "./renderElements/renderInitScreen";
import { renderLoginForm } from "./renderElements/renderLoginForm";
import { renderGameScreen } from "./renderElements/renderGameScreen";
import { initGameRoot } from "./helpers/gameRoot";


document.addEventListener("DOMContentLoaded", () => {
  const header = renderHeader();
  const main = renderMainElement();
  const loginForm = renderLoginForm();
  const initScreen = renderInitScreen();
  const startScreen = renderStartScreen();
  const gameScreen = renderGameScreen();
  main.append(loginForm, initScreen, startScreen, gameScreen);
  document.body.append(header, main);

  initGameRoot();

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
