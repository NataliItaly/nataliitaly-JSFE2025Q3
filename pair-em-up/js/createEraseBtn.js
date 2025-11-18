import { GAME, RULES } from "./variables.js";
import createElement from "./createElement.js";

export default function createEraseBtn() {
  const btn = createElement('button', 'tools__btn', 'Erase Number ', [{id: 'erase-number'}]);
  const btnSpan = createElement('span', 'tools__btn-span', `${RULES.maxEraserCount - GAME.wasErased}`, [{id: 'erase-count'}]);
  btn.append(btnSpan);
  btn.disabled = true;

  btn.addEventListener('click', function() {
    if (RULES.maxEraserCount - GAME.wasErased >= 0) {
      btn.disabled = true;
      return;
    }
    GAME.isErasing = true;
    GAME.wasErased++;
    btnSpan.textContent = RULES.maxEraserCount - GAME.wasErased;
    document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.remove('grid__cell--active'));
  });

  return btn
}