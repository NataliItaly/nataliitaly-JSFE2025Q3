import { GAME, RULES } from "./variables.js";
import shuffleArray from "./shuffleArray.js";
import createGridCells from "./createGridCells.js";

export default function setChaoticMode() {
  const rowsNumber = GAME.stage + 2;
  const chaoticArr = [];
  for (let i = 0; i < rowsNumber; i++) {
    const arr = Array.from({length: RULES.colsNumber}, (_, i) => i + 1);
    const shuffledArr = shuffleArray(arr);
    chaoticArr.push(...shuffledArr);
  }

  const cells = createGridCells();
  const grid =  document.querySelector('.grid')
  grid.innerHTML = '';
  grid.append(cells);
  const cellsArr = [...grid.children];

  for (let i = 0; i < chaoticArr.length; i++) {
    cellsArr[i].textContent = chaoticArr[i];
    cellsArr[i].dataset.value = chaoticArr[i];
  }
  document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.add('grid__cell--disabled'));
  GAME.digitsArr = chaoticArr;
}