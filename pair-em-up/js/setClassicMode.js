import { GAME } from "./variables.js";
import setSequenceNumbers from "./setSequenceNumbers.js";
import createGridCells from "./createGridCells.js";

export default function setClassicMode() {
  const currentArr = setSequenceNumbers();

  const cells = createGridCells();
  const grid =  document.querySelector('.grid')
  grid.innerHTML = '';
  grid.append(cells);
  const cellsArr = [...grid.children];

  for (let i = 0; i < currentArr.length; i++) {
    cellsArr[i].textContent = currentArr[i];
    cellsArr[i].dataset.value = currentArr[i];
  }
document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.add('grid__cell--disabled'));
  GAME.digitsArr = currentArr;
}