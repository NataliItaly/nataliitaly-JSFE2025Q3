import { GAME, RULES } from "./variables.js";
import createElement from "./createElement.js";
import updateSuccessStep from "./updateSuccessStep.js";
import updateFailStep from "./updateFailStep.js";
import saveCurrentGame from "./saveCurrentGame.js";
import resetToNullPrevState from "./resetToNullPrevState.js";


export default function createGridCells() {
  const cells = document.createDocumentFragment();

  for (let i = 0; i < GAME.rowsNumber * RULES.colsNumber; i++) {
    const cellX = i % RULES.colsNumber;
    const cellY = Math.floor(i / RULES.colsNumber);
    const gridCell = createElement('div', 'grid__cell', '', [{'data-x': cellX}, {'data-y': cellY}, {'data-num': i}]);

    gridCell.addEventListener('click', function(e) {
      if (!GAME.isPlaying) return;

      if (GAME.isErasing) {
        // delete all previous states
        resetToNullPrevState();
        // save current state
        const prevState = structuredClone(GAME.digitsArr);
        console.log('prev', prevState)
        GAME.state.erased = {prevStep: prevState};

        e.target.textContent = '';
        e.target.dataset.value = '';

        GAME.isErasing = false;
        GAME.step.current.value = null;
        GAME.step.current.num = null;
        GAME.step.current.value = null;
        GAME.step.current.coords = [null, null];
        GAME.digitsArr[e.target.dataset.num] = '';
        document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.remove('grid__cell--active'));

        saveCurrentGame();
        return;
      }

      GAME.moves++;
      document.getElementById('steps').textContent = GAME.moves;

      document.querySelectorAll('.grid__cell').forEach(cell => cell.classList.remove('grid__cell--active'));
      e.target.classList.add('grid__cell--active');

      if (GAME.step.current.value) {
        const prevElement = document.querySelector(`[data-num="${GAME.step.current.num}"]`);
        prevElement.classList.add('grid__cell--active');

        const isDoubleFive = e.target.dataset.value == 5 && GAME.step.current.value == 5;
        const isIdentical = !isDoubleFive && e.target.dataset.value == GAME.step.current.value;
        const isSumToTen = !isDoubleFive && Number(e.target.dataset.value) + Number(GAME.step.current.value) === 10;

        if (isDoubleFive || isIdentical || isSumToTen) {
          let newPoints = isDoubleFive ? RULES.doubleFivePair
            : isIdentical ? RULES.identicalPair
            : isSumToTen ? RULES.sumToTenPair : 0;

          // check if no numbers between in the same row with boundaries
          if (GAME.digitsArr.slice(Math.min(e.target.dataset.num, GAME.step.current.num), Math.max(e.target.dataset.num, GAME.step.current.num) + 1).filter(el => el !== '').length === 2) {
            /*if (isDoubleFive) GAME.score += RULES.doubleFivePair;
            if (isIdentical) GAME.score += RULES.identicalPair;
            if (isSumToTen) GAME.score += RULES.sumToTenPair;*/
            GAME.score += newPoints;
            GAME.pointsList.push(newPoints);
            updateSuccessStep(e.target, prevElement);
            saveCurrentGame();
          }
          // check if there are empty field between vertically
          else if (e.target.dataset.x == GAME.step.current.coords[0]) {
            const arr = [];
            const startNum = Math.min(e.target.dataset.num, GAME.step.current.num);
            const endNum = Math.max(e.target.dataset.num, GAME.step.current.num) + 1;
            let k = startNum
            while (k <= endNum) {
              arr.push(GAME.digitsArr[k]);
              k += RULES.colsNumber;
            }

            if (arr.filter(el => el !== '').length === 2) {
              /*if (isDoubleFive) GAME.score += RULES.doubleFivePair;
              if (isIdentical) GAME.score += RULES.identicalPair;
              if (isSumToTen) GAME.score += RULES.sumToTenPair;*/
              GAME.score += newPoints;
              GAME.pointsList.push(newPoints);

              updateSuccessStep(e.target, prevElement);
              saveCurrentGame();
            }
            else {
              updateFailStep(e.target, prevElement);
              return;
            }
          }
          else {
            updateFailStep(e.target, prevElement);
            return;
          }
        }
        else {
          updateFailStep(e.target, prevElement);
          return;
        }

      }

      else {
        GAME.step.current.value = e.target.dataset.value;
        GAME.step.current.num = e.target.dataset.num;
        GAME.step.current.coords[0] = e.target.dataset.x;
        GAME.step.current.coords[1] = e.target.dataset.y;

        saveCurrentGame();
      }

    });
    cells.append(gridCell);
  }
  return cells;
}
