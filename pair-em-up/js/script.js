import createElement from './createElement.js';
import createGrid from './createGrid.js';
import createHeader from './createHeader.js';
import createToolbar from './createToolbar.js';
import { GAME } from './variables.js';
import createToolsPanel from './createToolsPanel.js';
import renderGame from './renderGame.js';
import createSettings from './createSettings.js';
import createSettingsBtn from './createSettingsBtn.js';
import createGamesList from "./createGamesList.js";
import createGamesListBtn from './createGamesListBtn.js';
import createHintElement from './createHintElement.js';
import { isLightMode } from './createSettings.js';

export default function renderAll() {

  const header = createHeader();
  const toolbar = createToolbar();
  const main = createElement('div', 'main', '');
  const grid = createGrid();
  const toolsPanel = createToolsPanel();
  const settings = createSettings();
  const settingsBtn = createSettingsBtn();
  const gamesList = createGamesList();
  const gamesListBtn = createGamesListBtn();
  const hintElement = createHintElement();

  main.append(grid, toolsPanel);
  document.body.append(header, toolbar, main, settings, settingsBtn, gamesList, gamesListBtn, hintElement);

  document.querySelector(`#${GAME.mode}`).classList.add('toolbar__mode--active');

  if (isLightMode) {
    document.body.classList.add('light');
  }
  else {
    document.body.classList.remove('light');
  }

  if (document.getElementById('games-toggle').checked) {
    document.getElementById('won-games').classList.add('games__block--hidden');
  }
  else {
    document.getElementById('all-games').classList.add('games__block--hidden');
  }

  renderGame();
}

renderAll()


