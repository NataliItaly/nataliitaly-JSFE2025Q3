import { GAME, RULES } from "./variables.js";
import shuffleArray from "./shuffleArray.js";
import createGridCells from "./createGridCells.js";
import saveCurrentGame from "./saveCurrentGame.js";


export default function setChaoticMode() {
  const rowsNumber = GAME.stage + 2;
  const chaoticArr = [];
  for (let i = 0; i < rowsNumber; i++) {
    const arr = Array.from({length: RULES.colsNumber}, (_, i) => i + 1);
    const shuffledArr = shuffleArray(arr);
    chaoticArr.push(...shuffledArr);
  }

  let currentArr = GAME.stage === 1 ? chaoticArr : [...GAME.digitsArr, ...chaoticArr.slice(GAME.digitsArr.length)];
  GAME.digitsArr = currentArr;
  saveCurrentGame();

  return currentArr;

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