import './style.css'
import { createElement } from './scripts/utils/createElements';
import { loginPage } from './scripts/pages/loginPage';
import { mainPage } from './scripts/pages/mainPage';
import { renderPage } from './scripts/utils/renderPage';
import { getIsAuthenticated, setIsAuthenticated } from './scripts/states/authState';
import { loadUserFromStorage, setUser } from './scripts/states/userState';
import { renderApp } from './scripts/utils/renderApp';
import { wsClient } from './scripts/services/wsClient';
import { authController } from './scripts/auth/authController';
import { subscribe } from './scripts/states/stateListeners';

const APP = createElement({tag: 'div', className: 'app', id: 'app'});
document.body.append(APP);

async function initApp() {
  subscribe(renderApp);

  await wsClient.connect();

  await renderApp();
}

await initApp();

//const savedUser = await loadUserFromStorage();
  //console.log('auth after load', getIsAuthenticated());

  /* if (savedUser && !getIsAuthenticated()) {
    try {
      await authController.login(savedUser.login, savedUser.password);
    } catch(err) {
      console.error('Failed to re-login:', err);
      setIsAuthenticated(false);
      setUser(null);
    }
  } */

