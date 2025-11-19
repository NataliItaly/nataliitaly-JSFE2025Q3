import { GAME, RULES } from "./variables.js";

export default function setSequenceNumbers() {
  let n = 1;

  let currentNumbers = RULES.colsNumber * GAME.rowsNumber;
  const arr = [];
  while (arr.length < currentNumbers) {
    let str = String(n);
    for (let char of str) {
      if (!str.includes('0')) arr.push(char);
      if (arr.length === currentNumbers) break;
    }
    n++;
  }
  return arr;
}
/* for (let char of str) {
      if (char !== '0') arr.push(char);
      if (arr.length === currentNumbers) break;
    } */