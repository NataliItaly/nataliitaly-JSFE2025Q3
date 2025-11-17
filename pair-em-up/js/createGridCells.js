import { GAME } from "./variables.js";
import { RULES } from "./variables.js";
import createElement from "./createElement.js";

export default function createGridCells() {
  const cells = document.createDocumentFragment();

  for (let i = 0; i < (GAME.stage + 2) * GAME.colsNumber; i++) {
    const cellX = i % GAME.colsNumber;
    const cellY = Math.floor(i / GAME.colsNumber);
    const gridCell = createElement('div', 'grid__cell', '', [{'data-x': cellX}, {'data-y': cellY}, {'data-num': i}]);
    gridCell.addEventListener('click', function(e) {
      if (!GAME.isPlaying) return;

      document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.remove('grid__cell--active'));
      e.target.classList.add('grid__cell--active');

      if (GAME.step.current.value) {
        document.querySelector(`[data-num="${GAME.step.current.num}"]`).classList.add('grid__cell--active');
console.log('e.target.dataset.value', e.target.dataset.value, 'GAME.step.current.value', GAME.step.current.value)
        if (
          (Number(e.target.dataset.num) == Number(GAME.step.current.num) - 1)
          || (Number(e.target.dataset.num) == Number(GAME.step.current.num) + 1)
          || ((Number(e.target.dataset.x) == Number(GAME.step.current.coords[0])) && (Number(e.target.dataset.y) == Number(GAME.step.current.coords[1]) - 1))
          || ((Number(e.target.dataset.x) == Number(GAME.step.current.coords[0])) && (Number(e.target.dataset.y) == Number(GAME.step.current.coords[1]) + 1))
        ) {
          console.log('click near')
          if (e.target.dataset.value == 5 && GAME.step.current.value == 5) {
            GAME.score += RULES.doubleFivePair;
            console.log(GAME.score)
            e.target.textContent = '';
            document.querySelector(`[data-num="${GAME.step.current.num}"]`).textContent = '';

          }
          else if (e.target.dataset.value == GAME.step.current.value) {
            GAME.score += RULES.identicalPair;
            e.target.textContent = '';
            document.querySelector(`[data-num="${GAME.step.current.num}"]`).textContent = '';
            console.log(GAME.score)
          }
          else if (Number(e.target.dataset.value) + Number(GAME.step.current.value) === 10) {
            GAME.score += RULES.sumToTenPair;
            e.target.textContent = '';
            document.querySelector(`[data-num="${GAME.step.current.num}"]`).textContent = '';
            console.log(GAME.score)
          }
          else {
            return;
          }

        }
      }

      else {
        GAME.step.current.value = e.target.dataset.value;
        GAME.step.current.num = e.target.dataset.num;
        GAME.step.current.coords[0] = e.target.dataset.x;
        GAME.step.current.coords[1] = e.target.dataset.y;
      }

    });
    cells.append(gridCell);
  }
  return cells;
}