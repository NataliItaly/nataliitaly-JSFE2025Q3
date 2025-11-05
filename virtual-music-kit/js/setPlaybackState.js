import { state } from "./constants.js";

export default function setPlaybackState(isPlaying) {
  state.isSoundDisabled = isPlaying;

  // Отключаем все клавиши пианино
  document.querySelectorAll('.sound__wrapper').forEach(btn => {
    btn.disabled = isPlaying;
    btn.classList.toggle('sound__key--disabled', isPlaying);
  });

  document.querySelectorAll('.sequence__play-btn').forEach(btn => {
    btn.disabled = isPlaying;
    btn.classList.toggle('sound__key--disabled', isPlaying);
  });

  document.querySelectorAll('.sequence__edit-btn').forEach(btn => {
    btn.disabled = isPlaying;
    btn.classList.toggle('sound__key--disabled', isPlaying);
  });

  document.querySelectorAll('.sequence__ok-btn').forEach(btn => {
    btn.disabled = isPlaying;
    btn.classList.toggle('sound__key--disabled', isPlaying);
  });

  const addBtn = document.querySelector('.sequence__add-btn');
  if (addBtn) {
    addBtn.disabled = isPlaying;
    addBtn.classList.toggle('btn--disabled', isPlaying);
  }

}
