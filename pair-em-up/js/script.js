import addNumbersBtn from './addNumbersBtn.js';
import createElement from './createElement.js';
import createGrid from './createGrid.js';
import createHeader from './createHeader.js';
import createToolbar from './createToolbar.js';
import setClassicMode from './setClassicMode.js';
import { GAME } from './variables.js';
import createToolsPanel from './createToolsPanel.js';

const header = createHeader();
const toolbar = createToolbar();
const main = createElement('div', 'main', '');
const grid = createGrid();
const toolsPanel = createToolsPanel();

main.append(grid, toolsPanel);
document.body.append(header, toolbar, main);

document.querySelector(`#${GAME.mode}`).classList.add('toolbar__mode--active');

if (GAME.mode === 'classic') {
  setClassicMode();
}


