import createElement from "./createElement.js";

export default function createUndoBtn() {
  const btn = createElement('button', 'tools__btn', 'Undo Step ', [{id: 'undo-btn'}]);
  btn.disabled = true;

  btn.addEventListener('click', function() {

    if (!GAME.isPlaying) {
      document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.add('grid__cell--disabled'));
    }

    saveCurrentGame();
  });
  return btn;
}