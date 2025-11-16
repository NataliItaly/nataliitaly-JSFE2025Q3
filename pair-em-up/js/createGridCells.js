import { GAME } from "./variables.js";
import createElement from "./createElement.js";

export default function createGridCells() {
  const cells = document.createDocumentFragment();

  for (let i = 0; i < (GAME.stage + 2) * GAME.colsNumber; i++) {
    const gridCell = createElement('div', 'grid__cell', '');
    cells.append(gridCell);
  }
  return cells;
}