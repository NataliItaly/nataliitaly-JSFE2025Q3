import { GAME, RULES } from "./variables.js";

export default function setSequenceNumbers() {
  let n = 1;

  let currentNumbers = RULES.colsNumber * (GAME.stage * 3); //(GAME.stage + 2) - add 1 line;
  const arr = [];
console.log('nums quantity', currentNumbers)
  while (arr.length < currentNumbers) {
    let str = String(n);
    for (let char of str) {
      if (char !== '0') arr.push(char);
      if (arr.length === currentNumbers) break;
    }
    n++;
  }
console.log('sequence', arr)
  return arr;
}