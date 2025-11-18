import { GAME } from "./variables.js";
import setSequenceNumbers from "./setSequenceNumbers.js";
import createGridCells from "./createGridCells.js";

export default function setClassicMode() {
  const addedArr = setSequenceNumbers().slice(GAME.digitsArr.length);
  console.log('added arr', addedArr)
  const currentArr = [...GAME.digitsArr, ...addedArr];
  console.log('arr from mode', currentArr)
  GAME.digitsArr = currentArr;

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