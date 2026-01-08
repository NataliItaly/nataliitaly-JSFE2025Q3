import { createElement, createButtonElement } from "../utils/createElement.js";
import { isAudioAllowed, setAudioAllowed, toggleAudioAllowed } from "../helpers/audioState.js";

export function renderAudioBlock(path: string): HTMLElement {
  const audio = new Audio(`assets/${path}`);
  audio.preload = 'auto';

  const audioBlock = createElement({tag: 'div', className: 'game__audio-block'});
  const audioToggle = createButtonElement({className: 'button_tool game__audio-toggle', id: 'audio-toggle', type: 'button', text: '♪'});
  audioToggle.title = 'Toggle Audio';
  const audioBtn = createButtonElement({className: 'button_tool game__audio-btn', id: 'audio-btn', type: 'button', text: '🔈'});
  const audioBtnClass = isAudioAllowed() ? '' : 'game__audio-btn_hidden';
  audioBtn.classList.add(audioBtnClass);
  audioBlock.append(audioToggle, audioBtn);

  audioToggle.addEventListener('click', function() {
    const allowed = toggleAudioAllowed();

    if (allowed) {
      audioBtn.classList.remove('game__audio-btn_hidden');
      audioToggle.textContent = '⊘';
    } else {
      audioBtn.classList.add('game__audio-btn_hidden');
      audioToggle.textContent = '♪';
    }
  });

  audioBtn.addEventListener('click', function() {
    if (!isAudioAllowed()) return;

    if (audio.paused) {
      audio.currentTime = 0;
      audio.play();
      audioBtn.textContent = '🔇';
      audioBtn.classList.add('game__audio-btn_active')
    } else {
      audio.pause();
      audioBtn.textContent = '🔈';
      audioBtn.classList.remove('game__audio-btn_active')
    }
  });

  audio.addEventListener('ended', () => {
    audioBtn.textContent = '🔈';
    audioBtn.classList.remove('game__audio-btn_active');
  });

  return audioBlock;
}