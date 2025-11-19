import createGridCells from "./createGridCells.js";
import setChaoticMode from "./setChaoticMode.js";
import setClassicMode from "./setClassicMode.js";
import setRandomMode from "./setRandomMode.js";
import { GAME } from "./variables.js";

export default function renderGame() {
  let currentArr;
  if (GAME.mode === 'classic') currentArr = setClassicMode();
  else if (GAME.mode === 'random') currentArr = setRandomMode();
  else if (GAME.mode === 'chaotic') currentArr = setChaoticMode();

  const cells = createGridCells();
  const grid =  document.querySelector('.grid')
  grid.innerHTML = '';
  grid.append(cells);
  const cellsArr = [...grid.children];

  for (let i = 0; i < currentArr.length; i++) {
    cellsArr[i].textContent = currentArr[i];
    cellsArr[i].dataset.value = currentArr[i];
  }

  if (!GAME.isPlaying) {
    document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.add('grid__cell--disabled'));
  }
}