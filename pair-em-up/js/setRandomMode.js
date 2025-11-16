import setSequenceNumbers from "./setSequenceNumbers.js";
import createGridCells from "./createGridCells.js";
import { GAME } from "./variables.js";
import shuffleArray from "./shuffleArray.js";

export default function setRandomMode() {
  setSequenceNumbers()
  const totalArr = [];
  for (let i = 0; i < GAME.digitsArr.length / GAME.colsNumber; i++) {
    const rowArr = GAME.digitsArr.slice(i * GAME.colsNumber, (i + 1) * GAME.colsNumber);
    totalArr.push(rowArr);
  }

  const shuffledArr = [];
  for (let row of totalArr) {
    const shuffledRow = shuffleArray(row);
    shuffledArr.push(...shuffledRow);
  }
  console.log('shuffle arr', shuffledArr);

  const cells = createGridCells();
  const grid =  document.querySelector('.grid')
  grid.innerHTML = '';
  grid.append(cells);
  const cellsArr = [...grid.children];
  console.log(document.querySelector('.grid'));
  for (let i = 0; i < shuffledArr.length; i++) {
    console.log(shuffledArr[i])
    console.log(cells[i])
    cellsArr[i].textContent = shuffledArr[i]
  }
}