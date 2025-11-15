import createElement from "./createElement.js";
import {MODE} from './script.js'

export default function createToolbar() {
  const toolbar = createElement('div', 'toolbar', '');
  const toolbarMode = createElement('div', 'toolbar__mode', 'Mode');
  const toolbarModeClassic = createElement('button', 'toolbar__mode-btn', 'Classic', [{id: 'classic-mode'}]);
  const toolbarModeRandom = createElement('button', 'toolbar__mode-btn', 'Random', [{id: 'random-mode'}]);
  const toolbarModeChaotic = createElement('button', 'toolbar__mode-btn', 'Chaotic', [{id: 'chaotic-mode'}]);
  toolbarMode.append(toolbarModeClassic, toolbarModeRandom, toolbarModeChaotic);

  toolbar.addEventListener('click', function(e) {
    if (e.target.id === 'classic-mode') {
      MODE.value = 'classic';
    }
    if (e.target.id === 'random-mode') {
      MODE.value = 'random';
    }
    if (e.target.id === 'chaotic-mode') {
      MODE.value = 'chaotic';
    }
    console.log(MODE)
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
  timer.append(timerSpan, timerBtn);

  toolbar.append(toolbarMode, timer);

  return toolbar;
}