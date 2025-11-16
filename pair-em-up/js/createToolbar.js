import createElement from "./createElement.js";
import { GAME } from "./variables.js";
import setClassicMode from "./setClassicMode.js";

export default function createToolbar() {
  const toolbar = createElement('div', 'toolbar', '');
  const toolbarMode = createElement('div', 'toolbar__mode', 'Mode');
  const toolbarModeClassic = createElement('button', 'toolbar__mode-btn', 'Classic', [{id: 'classic'}]);
  const toolbarModeRandom = createElement('button', 'toolbar__mode-btn', 'Random', [{id: 'random'}]);
  const toolbarModeChaotic = createElement('button', 'toolbar__mode-btn', 'Chaotic', [{id: 'chaotic'}]);
  toolbarMode.append(toolbarModeClassic, toolbarModeRandom, toolbarModeChaotic);

  toolbar.addEventListener('click', function(e) {
    if (e.target.classList.contains('toolbar__mode-btn')) {
      const toolbarBtns = toolbar.querySelectorAll('.toolbar__mode-btn');
      toolbarBtns.forEach(btn => btn.classList.remove('toolbar__mode--active'));
      e.target.classList.add('toolbar__mode--active');
      GAME.mode = e.target.id;
    }

    /*if (e.target.id === 'classic-mode') {
      setClassicMode();
    }
    if (e.target.id === 'random-mode') {
      GAME.mode = 'random';
      toolbarBtns.forEach(btn => btn.classList.remove('toolbar__mode--active'));
    }
    if (e.target.id === 'chaotic-mode') {
      GAME.mode = 'chaotic';
      toolbarBtns.forEach(btn => btn.classList.remove('toolbar__mode--active'));
    }*/
    console.log(GAME)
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
  timerBtn.addEventListener('click', function() {
    if (GAME.isPlaying === false) {
      GAME.isPlaying = true;
    }
  });
  timer.append(timerSpan, timerBtn);

  toolbar.append(toolbarMode, timer);

  return toolbar;
}