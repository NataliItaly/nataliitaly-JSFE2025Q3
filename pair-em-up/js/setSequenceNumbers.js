import { GAME } from "./variables.js";

export default function setSequenceNumbers() {
  let n = 1;

  let currentNumbers = (GAME.stage === 1 && GAME.stage + 2 <= GAME.maxRowsNumber) ? GAME.colsNumber * 3 : GAME.colsNumber * (GAME.stage + 2);

  while (GAME.digitsArr.length < currentNumbers) {
    let str = String(n);
    for (let char of str) {
      if (char !== '0') GAME.digitsArr.push(char);
      if (GAME.digitsArr.length === 27) break;
    }
    n++;
  }
}