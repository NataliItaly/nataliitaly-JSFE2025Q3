import './style.css'
import { createElement } from './scripts/utils/createElements';
import { loginPage } from './scripts/pages/loginPage';
import { mainPage } from './scripts/pages/mainPage';
import { renderPage } from './scripts/utils/renderPage';
import { getIsAuthenticated } from './scripts/states/authState';
import { loadUserFromStorage } from './scripts/states/userState';
import { renderApp } from './scripts/utils/renderApp';

const APP = createElement({tag: 'div', className: 'app', id: 'app'});
document.body.append(APP);

loadUserFromStorage();
console.log('auth after load', getIsAuthenticated());
renderApp();
/* if (isAuth) {
  renderPage(mainPage());
} else {
  renderPage(loginPage())
} */
/* if (getIsAuthenticated()) {
  renderPage(mainPageEl);
} else {
  renderPage(loginEl);
} */
//APP.append(loginEl, mainPageEl);
