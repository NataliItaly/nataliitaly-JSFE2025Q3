import { GAME } from "./variables.js";
import { RULES } from "./variables.js";
import createElement from "./createElement.js";
import playAudio from "./playAudio.js";

export default function createGridCells() {
  const cells = document.createDocumentFragment();

  for (let i = 0; i < (GAME.stage + 2) * GAME.colsNumber; i++) {
    const cellX = i % GAME.colsNumber;
    const cellY = Math.floor(i / GAME.colsNumber);
    const gridCell = createElement('div', 'grid__cell', '', [{'data-x': cellX}, {'data-y': cellY}, {'data-num': i}]);
    gridCell.addEventListener('click', function(e) {
      if (!GAME.isPlaying) return;

      GAME.moves++;

      document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.remove('grid__cell--active'));
      e.target.classList.add('grid__cell--active');

      if (GAME.step.current.value) {
        const prevElement = document.querySelector(`[data-num="${GAME.step.current.num}"]`);
        prevElement.classList.add('grid__cell--active');
        if (
          (Number(e.target.dataset.num) == Number(GAME.step.current.num) - 1)
          || (Number(e.target.dataset.num) == Number(GAME.step.current.num) + 1)
          || ((Number(e.target.dataset.x) == Number(GAME.step.current.coords[0])) && (Number(e.target.dataset.y) == Number(GAME.step.current.coords[1]) - 1))
          || ((Number(e.target.dataset.x) == Number(GAME.step.current.coords[0])) && (Number(e.target.dataset.y) == Number(GAME.step.current.coords[1]) + 1))
        ) {
          console.log('click near')
          if (e.target.dataset.value == 5 && GAME.step.current.value == 5) {
            GAME.score += RULES.doubleFivePair;
            setTimeout(function() {
              e.target.classList.add('pair');
              prevElement.classList.add('pair');
            }, 1000);
            e.target.textContent = '';
            prevElement.textContent = '';

          }
          else if (e.target.dataset.value == GAME.step.current.value) {
            GAME.score += RULES.identicalPair;
            e.target.classList.add('pair');
            prevElement.classList.add('pair');
            setTimeout(function() {
              playAudio('pair');
              e.target.classList.remove('pair');
              prevElement.classList.remove('pair');
              e.target.classList.remove('grid__cell--active');
              prevElement.classList.remove('grid__cell--active');
              e.target.textContent = '';
              prevElement.textContent = '';
              console.log(GAME)
              console.log('pair')

            }, 400);
            GAME.step.current.value = null;
            GAME.step.current.num = null;
            GAME.step.current.coords[0] = null;
            GAME.step.current.coords[1] = null;
            prevElement.dataset.value = '';
            e.target.dataset.value = '';
            GAME.digitsArr[prevElement.dataset.num] = '';
            GAME.digitsArr[e.target.dataset.num] = ''
            console.log(GAME)

            const scoreElement = document.querySelector('.result__current');

            setTimeout(function() {
              scoreElement.textContent = GAME.score;
              scoreElement.classList.add('result__current--active');
              setTimeout(function() {
                scoreElement.classList.remove('result__current--active');
                playAudio('score');
                console.log('score')
              }, 400)

            }, 700);

          }
          else if (Number(e.target.dataset.value) + Number(GAME.step.current.value) === 10) {
            GAME.score += RULES.sumToTenPair;
            setTimeout(function() {
              e.target.classList.add('pair');
              prevElement.classList.add('pair');
            }, 1000);
            e.target.textContent = '';
            prevElement.textContent = '';
          }
          else {
            return;
          }
          console.log(GAME.score)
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