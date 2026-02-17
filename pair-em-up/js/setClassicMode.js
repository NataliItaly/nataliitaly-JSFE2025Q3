import { GAME } from "./variables.js";
import setSequenceNumbers from "./setSequenceNumbers.js";
import saveCurrentGame from "./saveCurrentGame.js";


export default function setClassicMode() {
  let currentArr;
  if (GAME.isUndoing) {
    currentArr = GAME.digitsArr;
  }
  else {
    const addedArr = setSequenceNumbers().slice(GAME.digitsArr.length);
    currentArr = GAME.stage === 1 ? setSequenceNumbers() : [...GAME.digitsArr, ...addedArr];
    GAME.digitsArr = currentArr;
  }
  saveCurrentGame();

  return currentArr;
}