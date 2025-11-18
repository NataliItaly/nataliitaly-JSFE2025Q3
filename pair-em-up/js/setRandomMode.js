import setSequenceNumbers from "./setSequenceNumbers.js";
import createGridCells from "./createGridCells.js";
import { GAME, RULES } from "./variables.js";
import shuffleArray from "./shuffleArray.js";

export default function setRandomMode() {
  const arr = setSequenceNumbers();
  const totalArr = [];
  for (let i = 0; i < arr.length / RULES.colsNumber; i++) {
    const rowArr = arr.slice(i * RULES.colsNumber, (i + 1) * RULES.colsNumber);
    totalArr.push(rowArr);
  }

  const shuffledArr = [];
  for (let row of totalArr) {
    const shuffledRow = shuffleArray(row);
    shuffledArr.push(...shuffledRow);
  }
console.log('shuffled', shuffledArr)
console.log('stage', GAME.stage)
let currentArr = GAME.stage === 1 ? shuffledArr : [...GAME.digitsArr, ...shuffledArr.slice(GAME.digitsArr.length)];
  GAME.digitsArr = currentArr;
console.log('cuurent', currentArr)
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