import setSequenceNumbers from "./setSequenceNumbers.js";
import createGridCells from "./createGridCells.js";
import { GAME, RULES } from "./variables.js";
import shuffleArray from "./shuffleArray.js";

export default function setRandomMode() {
  const currentArr = setSequenceNumbers();
  const totalArr = [];
  for (let i = 0; i < currentArr.length / RULES.colsNumber; i++) {
    const rowArr = currentArr.slice(i * RULES.colsNumber, (i + 1) * RULES.colsNumber);
    totalArr.push(rowArr);
  }

  const shuffledArr = [];
  for (let row of totalArr) {
    const shuffledRow = shuffleArray(row);
    shuffledArr.push(...shuffledRow);
  }

  const cells = createGridCells();
  const grid =  document.querySelector('.grid')
  grid.innerHTML = '';
  grid.append(cells);
  const cellsArr = [...grid.children];

  for (let i = 0; i < shuffledArr.length; i++) {
    cellsArr[i].textContent = shuffledArr[i];
    cellsArr[i].dataset.value = shuffledArr[i];
  }
  document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.add('grid__cell--disabled'));
  GAME.digitsArr = shuffledArr;
}