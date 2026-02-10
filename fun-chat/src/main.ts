import './style.css'
import { createElement } from './scripts/utils/createElements';
import { renderApp } from './scripts/utils/renderApp';
import { wsClient } from './scripts/services/wsClient';
import { subscribe } from './scripts/states/stateListeners';
import { renderUsersList } from './scripts/utils/renderUsersList';
import { renderDialogs } from './scripts/utils/renderDialogs';

const APP = createElement({tag: 'div', className: 'app', id: 'app'});
document.body.append(APP);

async function initApp() {
  subscribe(renderApp);

  await wsClient.connect();

  await renderApp();

/*
  subscribe(() => {
    renderUsersList();
    renderDialogs();
  }); */
}

await initApp();

