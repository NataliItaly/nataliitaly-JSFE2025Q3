import createElement from "./createElement.js";
import setClassicMode from "./setClassicMode.js";
import { GAME } from "./variables.js";
import createGridCells from "./createGridCells.js";

export default function createGrid() {
  const grid = createElement('div', 'grid', '');
  /* const cells = createGridCells();
  grid.append(cells); */
  return grid;
}