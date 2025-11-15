import createElement from './createElement.js';
import createGrid from './createGrid.js';
import createHeader from './createHeader.js';
import createToolbar from './createToolbar.js';
import { rowsNumber, colsNumber, digitsArr, digitsQuantity, gameStage } from './variables.js';
export const MODE = {value: 'classic'};

const header = createHeader();
const toolbar = createToolbar();
const main = createElement('div', 'main', '');
const grid = createGrid();
main.append(grid);
document.body.append(header, toolbar, main);


let n = 1;

while (digitsArr.length < digitsQuantity * gameStage) {
  let str = String(n);
  for (let char of str) {
    if (char !== '0') digitsArr.push(char);
    if (digitsArr.length === 27) break;
  }
  n++;
}

const cells = Array.from(document.querySelectorAll('.grid__cell'));

for (let i = 0; i < digitsArr.length; i++) {
  cells[i].textContent = digitsArr[i];
}