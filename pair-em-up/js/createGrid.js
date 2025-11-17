import createElement from "./createElement.js";
import setClassicMode from "./setClassicMode.js";
import { GAME } from "./variables.js";
import createGridCells from "./createGridCells.js";

export default function createGrid() {
  const grid = createElement('div', 'grid', '', [{title: 'Click Start Game Button to start the game'}]);
  /* const cells = createGridCells();
  grid.append(cells); */
  return grid;
}