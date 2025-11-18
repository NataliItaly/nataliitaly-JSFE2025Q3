import createElement from "./createElement.js";
import { GAME } from "./variables.js";
import setClassicMode from "./setClassicMode.js";
import setRandomMode from "./setRandomMode.js";
import setChaoticMode from "./setChaoticMode.js";
import setTimerString from "./setTimerString.js";
import startGame from "./startGame.js";
import finishGame from "./finishGame.js";
import saveCurrentGame from "./saveCurrentGame.js";


export default function createToolbar() {
  const toolbar = createElement('div', 'toolbar', '');
  const toolbarMode = createElement('div', 'toolbar__mode', '');
  //const toolbarModeTitle = createElement('span', 'toolbar__mode-title', 'Mode');
  const toolbarModeClassic = createElement('button', 'toolbar__mode-btn', 'Classic Mode', [{id: 'classic'}]);
  const toolbarModeRandom = createElement('button', 'toolbar__mode-btn', 'Random Mode', [{id: 'random'}]);
  const toolbarModeChaotic = createElement('button', 'toolbar__mode-btn', 'Chaotic Mode', [{id: 'chaotic'}]);
  toolbarMode.append(toolbarModeClassic, toolbarModeRandom, toolbarModeChaotic);

  toolbar.addEventListener('click', function(e) {
    if (e.target.classList.contains('toolbar__mode-btn')) {
      const toolbarBtns = toolbar.querySelectorAll('.toolbar__mode-btn');
      toolbarBtns.forEach(btn => btn.classList.remove('toolbar__mode--active'));
      e.target.classList.add('toolbar__mode--active');
      GAME.mode = e.target.id;

      saveCurrentGame();
    }

    if (e.target.id === 'classic') {
      setClassicMode();
    }
    if (e.target.id === 'random') {
      setRandomMode();
    }
    if (e.target.id === 'chaotic') {
      setChaoticMode();
    }
  });

  const timerEl = createElement('div', 'timer', '');
  const timerStr = setTimerString(GAME.currentTime);
  const timerSpan = createElement('span', 'timer__span', timerStr);
  const timerBtn = createElement('button', 'timer__btn', 'Start Game', [{id: 'game-btn'}]);
  timerBtn.addEventListener('click', function(e) {
    if (GAME.isPlaying === false) {
      startGame(e);
    }
    else {
      finishGame(e);
    }
  });
  timerEl.append(timerSpan, timerBtn);

  toolbar.append(toolbarMode, timerEl);

  return toolbar;
}