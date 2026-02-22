import { createElement, createButtonElement } from '../utils/createElement';
import { isAudioAllowed, toggleAudioAllowed } from '../helpers/audioState';
import { isAudioAllowed, toggleAudioAllowed } from '../helpers/audioState';

export function renderAudioBlock(path: string): HTMLElement {
  const audio = new Audio(`assets/${path}`);
  audio.preload =      'auto';

  const audioBlock = createElement({
    tag: 'div',
    className: 'game__audio-block',
  });
  const audioToggle = createButtonElement({
    className: 'button_tool game__audio-toggle',
    id: 'audio-toggle',
    type: 'button',
    text: '♪',
  });
  audioToggle.textContent = isAudioAllowed() ? '⊘' : '♪';
  audioToggle.title = 'Toggle Audio';
  const audioBtn = createButtonElement({
    className: 'button_tool game__audio-btn',
    id: 'audio-btn',
    type: 'button',
    text: '🔈',
  });
  audioBtn.classList.toggle('game__audio-btn_hidden', !isAudioAllowed());
  audioBlock.append(audioToggle, audioBtn);

  audioToggle.addEventListener('click', () => {
    toggleAudioAllowed();
    if (isAudioAllowed()) {
      audioBtn.classList.remove('game__audio-btn_hidden');
      audioToggle.textContent = '⊘';
    } else {
      audioBtn.classList.add('game__audio-btn_hidden');
      audioToggle.textContent = '♪';
    }
  });

  audioBtn.addEventListener('click', () => {
    if (!isAudioAllowed()) return;

    if (audio.paused) {
      audio.currentTime = 0;
      audio.play();
      audioBtn.textContent = '🔇';
      audioBtn.classList.add('game__audio-btn_active');
    } else {
      audio.pause();
      audioBtn.textContent = '🔈';
      audioBtn.classList.remove('game__audio-btn_active');
    }
  });

  audio.addEventListener('ended', () => {
    audioBtn.textContent = '🔈';
    audioBtn.classList.remove('game__audio-btn_active');
  });

  return audioBlock;
}
