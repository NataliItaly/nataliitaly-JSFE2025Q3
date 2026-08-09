import './style.css'
import { createElement } from './scripts/utils/createElements';
import { renderApp } from './scripts/utils/renderApp';
import { wsClient } from './scripts/services/wsClient';
import { subscribe } from './scripts/states/stateListeners';
import { about } from './scripts/components/about';
import { errorMessage } from './scripts/components/errorMessage';

const APP = createElement({tag: 'div', className: 'app', id: 'app'});
const aboutEl = about();
const errorMessageEl = errorMessage();
document.body.append(APP, aboutEl, errorMessageEl);

async function initApp() {
  subscribe(renderApp);

  await wsClient.connect();

  await renderApp();
}

await initApp();

