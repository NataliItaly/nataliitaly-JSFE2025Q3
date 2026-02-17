import { GAME, RULES } from "./variables.js";
import createElement from "./createElement.js";
import saveCurrentGame from "./saveCurrentGame.js";

export default function createEraseBtn() {
  const btn = createElement('button', 'tools__btn', 'Erase Number ', [{id: 'erase-number'}]);
  const btnSpan = createElement('span', 'tools__btn-span', `${RULES.maxEraserCount - GAME.wasErased}`, [{id: 'erase-count'}]);
  btn.append(btnSpan);
  btn.disabled = true;

  btn.addEventListener('click', function() {
    GAME.isErasing = true;
    GAME.wasErased++;
    btnSpan.textContent = RULES.maxEraserCount - GAME.wasErased;
    document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.remove('grid__cell--active'));

    if (RULES.maxEraserCount - GAME.wasErased <= 0) {
      setTimeout(function() {
        btn.disabled = true;
      }, 400)
    }

    saveCurrentGame();
  });

  return btn
}