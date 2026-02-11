import './style.css'
import { createElement } from './scripts/utils/createElements';
import { renderApp } from './scripts/utils/renderApp';
import { wsClient } from './scripts/services/wsClient';
import { subscribe } from './scripts/states/stateListeners';
import { about } from './scripts/components/about';

const APP = createElement({tag: 'div', className: 'app', id: 'app'});
const aboutEl = about();
document.body.append(APP, aboutEl);

async function initApp() {
  subscribe(renderApp);

  await wsClient.connect();

  await renderApp();
}

await initApp();

