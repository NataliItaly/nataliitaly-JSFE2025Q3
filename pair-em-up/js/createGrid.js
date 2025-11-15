import createElement from "./createElement.js";
import { rowsNumber, colsNumber } from "./variables.js";

export default function createGrid() {
  const grid = createElement('div', 'grid', '');

  for (let i = 0; i < rowsNumber * colsNumber; i++) {
    const gridCell = createElement('div', 'grid__cell', '');
    grid.append(gridCell)
  }

  return grid;
}