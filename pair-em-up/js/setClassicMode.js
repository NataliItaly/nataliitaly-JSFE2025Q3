import { GAME } from "./variables.js";
import setSequenceNumbers from "./setSequenceNumbers.js";

export default function setClassicMode() {
  setSequenceNumbers();

  const cells = Array.from(document.querySelectorAll('.grid__cell'));
  for (let i = 0; i < GAME.digitsArr.length; i++) {
    cells[i].textContent = '';
    cells[i].textContent = GAME.digitsArr[i];
  }
}