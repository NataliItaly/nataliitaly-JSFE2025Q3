import { GAME, RULES } from "./variables.js";
import createElement from "./createElement.js";
import shuffleArray from "./shuffleArray.js";
import createGridCells from "./createGridCells.js";
import saveCurrentGame from "./saveCurrentGame.js";

export default function createShuffleBtn() {
  const btn = createElement('button', 'tools__btn', 'Shuffle Numbers ', [{id: 'shuffle-btn'}]);
  const btnSpan = createElement('span', 'tools__btn-span', `${RULES.maxShuffle - GAME.wasShuffled}`, [{id: 'shuffle-count'}]);
  btn.append(btnSpan);
  btn.disabled = true;

  btn.addEventListener('click', function() {
    GAME.wasShuffled++;

     // reset prev state
    for (let key in GAME.state) {
      GAME.state[key] = null;
    }
    // save prev state
    const prevState = structuredClone(GAME.digitsArr);
    GAME.state.shuffled = {prevStep: prevState};
    console.log('state', GAME.state);

    btnSpan.textContent = RULES.maxShuffle - GAME.wasShuffled;
    const shuffledDigits = shuffleArray(GAME.digitsArr);
    GAME.digitsArr = shuffledDigits;

    const cells = createGridCells();
    const grid =  document.querySelector('.grid')
    grid.innerHTML = '';
    grid.append(cells);
    const cellsArr = [...grid.children];

    for (let i = 0; i < GAME.digitsArr.length; i++) {
      cellsArr[i].textContent = GAME.digitsArr[i];
      cellsArr[i].dataset.value = GAME.digitsArr[i];
    }

    if (GAME.wasShuffled >= RULES.maxShuffle) {
      setTimeout(function() {
        btn.disabled = true;
      });
    }

    if (!GAME.isPlaying) {
      document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.add('grid__cell--disabled'));
    }

    saveCurrentGame();
  });
  return btn;
}