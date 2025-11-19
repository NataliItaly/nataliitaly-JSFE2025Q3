import addNumbersBtn from './addNumbersBtn.js';
import createElement from './createElement.js';
import createGrid from './createGrid.js';
import createHeader from './createHeader.js';
import createToolbar from './createToolbar.js';
import { GAME } from './variables.js';
import createToolsPanel from './createToolsPanel.js';
import renderGame from './renderGame.js';
import createSettings from './createSettings.js';
import createSettingsBtn from './createSettingsBtn.js';
import { isLightMode } from './createSettings.js';

const header = createHeader();
const toolbar = createToolbar();
const main = createElement('div', 'main', '');
const grid = createGrid();
const toolsPanel = createToolsPanel();
const settings = createSettings();
const settingsBtn = createSettingsBtn();

main.append(grid, toolsPanel);
document.body.append(header, toolbar, main, settings, settingsBtn);

document.querySelector(`#${GAME.mode}`).classList.add('toolbar__mode--active');

if (isLightMode) {
  document.body.classList.add('light');
}
else {
  document.body.classList.remove('light');
}

renderGame();


