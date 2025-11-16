import createElement from "./createElement.js";
import { GAME } from "./variables.js";
import setClassicMode from "./setClassicMode.js";
import setRandomMode from "./setRandomMode.js";
import setChaoticMode from "./setChaoticMode.js";
import startGame from "./startGame.js";
import finishGame from "./finishGame.js";

export default function createToolbar() {
  const toolbar = createElement('div', 'toolbar', '');
  const toolbarMode = createElement('div', 'toolbar__mode', '');
  const toolbarModeTitle = createElement('span', 'toolbar__mode-title', 'Mode');
  const toolbarModeClassic = createElement('button', 'toolbar__mode-btn', 'Classic', [{id: 'classic'}]);
  const toolbarModeRandom = createElement('button', 'toolbar__mode-btn', 'Random', [{id: 'random'}]);
  const toolbarModeChaotic = createElement('button', 'toolbar__mode-btn', 'Chaotic', [{id: 'chaotic'}]);
  toolbarMode.append(toolbarModeTitle, toolbarModeClassic, toolbarModeRandom, toolbarModeChaotic);

  toolbar.addEventListener('click', function(e) {
    if (e.target.classList.contains('toolbar__mode-btn')) {
      const toolbarBtns = toolbar.querySelectorAll('.toolbar__mode-btn');
      toolbarBtns.forEach(btn => btn.classList.remove('toolbar__mode--active'));
      e.target.classList.add('toolbar__mode--active');
      GAME.mode = e.target.id;
    }

    if (e.target.id === 'classic') {
      setClassicMode();
    }
    if (e.target.id === 'random') {
      setRandomMode();
      console.log('random arr', GAME.digitsArr)
    }
    if (e.target.id === 'chaotic') {
      setChaoticMode();
    }
  });

  const timer = createElement('div', 'timer', '');
  const setTimer = () => {
    let time = 0;
      time += 1;
      const hours = Math.floor(time / 60);
      const minutes = time % 60;
      return `${hours}:${minutes}`;
  }
  const timerSpan = createElement('span', 'timer__span', '00:00');
  const timerBtn = createElement('button', 'timer__btn', 'Start Game');
  timerBtn.addEventListener('click', function(e) {
    if (GAME.isPlaying === false) {
      startGame(e);
    }
    else {
      finishGame(e);
    }
  });
  timer.append(timerSpan, timerBtn);

  toolbar.append(toolbarMode, timer);

  return toolbar;
}