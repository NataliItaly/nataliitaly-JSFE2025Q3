import { GAME, RULES } from "./variables.js";
import createElement from "./createElement.js";

export default function createEraseBtn() {
  const btn = createElement('button', 'tools__btn', 'Erase Number ', [{id: 'erase-number'}]);
  const btnSpan = createElement('span', 'tools__btn-span', `${RULES.maxEraserCount - GAME.wasErased}`, [{id: 'erase-count'}]);
  btn.append(btnSpan);
  btn.disabled = true;

  btn.addEventListener('click', function() {
    if (GAME.wasErased >= RULES.maxEraserCount) {
      btn.disabled = true;
      return;
    }
    GAME.isErasing = true;
    GAME.wasErased++;
    document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.remove('grid__cell--active'));
  });

  return btn
}