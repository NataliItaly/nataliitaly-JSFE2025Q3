import './style.css'
import { createElement } from './scripts/utils/createElements';
import { loginPage } from './scripts/pages/loginPage';
import { mainPage } from './scripts/pages/mainPage';
import { renderPage } from './scripts/utils/renderPage';

const APP = createElement({tag: 'div', className: 'app', id: 'app'});
document.body.append(APP);
const loginEl = loginPage();
renderPage(loginEl);
//const mainPageEl = mainPage();
//APP.append(loginEl, mainPageEl);
