import './style.css'
import { createElement } from './scripts/utils/createElements';
import { loginPage } from './scripts/pages/loginPage';

const APP = createElement({tag: 'div', className: 'app', id: 'app'});
const loginEl = loginPage();
APP.append(loginEl);
document.body.append(APP);
