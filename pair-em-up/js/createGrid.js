import createElement from "./createElement.js";

export default function createGrid() {
  const grid = createElement('div', 'grid', '', [{title: 'Click Start Game Button to start the game'}]);
  return grid;
}