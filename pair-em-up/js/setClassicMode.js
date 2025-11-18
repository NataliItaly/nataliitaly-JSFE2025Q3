import { GAME } from "./variables.js";
import setSequenceNumbers from "./setSequenceNumbers.js";
import createGridCells from "./createGridCells.js";
import saveCurrentGame from "./saveCurrentGame.js";


export default function setClassicMode() {
  const addedArr = setSequenceNumbers().slice(GAME.digitsArr.length);
  const currentArr = GAME.stage === 1 ? setSequenceNumbers() : [...GAME.digitsArr, ...addedArr];
  GAME.digitsArr = currentArr;
  saveCurrentGame();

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