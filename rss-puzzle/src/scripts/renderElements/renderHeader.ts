import { createElement, createButtonElement } from '../utils/createElement';
import { isLoggedIn, greetingMessage } from '../helpers/storage';

export function renderHeader() {
  const header = createElement({
    tag: 'header',
    className: 'header',
    id: 'header',
    text: '',
  });

  const headerNav = createElement({
    tag: 'nav',
    className: 'header__nav',
    id: 'header-nav',
    text: '',
  });
  const headerMenu = createElement({
    tag: 'ul',
    className: 'header__menu',
    id: 'header-menu',
    text: '',
  });
  const headerMenuItem = createElement({
    tag: 'li',
    className: 'header__item',
    text: '',
  });

  const buttonText = isLoggedIn() ? 'Log Out' : 'Log In';
  const accessButton = createButtonElement({
    className: 'header__access',
    id: 'access-btn',
    type: 'button',
    text: buttonText,
    isDisabled: false,
  });

  accessButton.addEventListener('click', () => {
    const loggedIn = isLoggedIn();

    if (loggedIn) {
      // exit
      accessButton.textContent = 'Log In';

      const startScreen = document.getElementById(
        'start-screen',
      ) as HTMLElement;
      if (startScreen) {
        startScreen.classList.remove('start_active');
      }

      const gameScreen = document.getElementById('game-screen') as HTMLElement;
      if (gameScreen) {
        gameScreen.classList.remove('game_active');
      }

      const initScreen = document.getElementById('init-screen') as HTMLElement;
      if (initScreen) {
        initScreen.classList.add('init_active');
      }

      localStorage.removeItem('formData');

      const headerMessage = document.querySelector(
        '#header-greeting',
      ) as HTMLElement;
      if (headerMessage) {
        headerMessage.textContent = greetingMessage();
      }

      return;
    }

    const initScreen = document.getElementById('init-screen') as HTMLElement;
    if (initScreen) {
      initScreen.classList.add('init_active');
    }
    const loginContainer = document.querySelector(
      '#login-container',
    ) as HTMLElement;
    if (loginContainer) {
      loginContainer.classList.add('login_active');
    }
  });

  headerMenuItem.append(accessButton);
  headerMenu.append(headerMenuItem);

  const greetingMess = greetingMessage();
  const headerGreeting = createElement({
    tag: 'p',
    className: 'header__greeting',
    id: 'header-greeting',
    text: greetingMess,
  });

  headerNav.append(headerMenu, headerGreeting);
  header.append(headerNav);

  return header;
}
