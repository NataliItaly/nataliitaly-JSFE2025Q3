import './style.css'
import { createElement } from './scripts/utils/createElements';
import { loginPage } from './scripts/pages/loginPage';
import { mainPage } from './scripts/pages/mainPage';

const APP = createElement({tag: 'div', className: 'app', id: 'app'});
const loginEl = loginPage();
const mainPageEl = mainPage();
APP.append(loginEl, mainPageEl);
document.body.append(APP);
