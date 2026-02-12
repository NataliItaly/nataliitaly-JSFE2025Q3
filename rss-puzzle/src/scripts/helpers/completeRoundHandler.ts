import { setRoundComplete } from './gameResultState';
import { setIsGuess } from './dragHandlers';
import { setAudioAllowed } from './audioState';
import { setHintAllowed, setHint } from './hintsState';
import { getCurrentSentence } from './levelState';

export function completeRoundHandler() {
  // update game state
  setRoundComplete();
  setIsGuess(true);

  // update UI
  const sourceBlock = document.getElementById('source-block') as HTMLElement;
  if (sourceBlock) {
    sourceBlock.innerHTML = '';
  }

  // allow hints
  setAudioAllowed(true);
  const audioBtn = document.getElementById('audio-btn') as HTMLButtonElement;
  if (audioBtn) {
    audioBtn.classList.remove('game__audio-btn_hidden');
  }
  const audioToggle = document.getElementById(
    'audio-toggle',
  ) as HTMLButtonElement;
  if (audioToggle) {
    audioToggle.textContent = '⊘';
  }

  setHintAllowed(true);
  setHint(true);
  const hintText = document.getElementById('hint-text') as HTMLButtonElement;
  if (hintText) {
    hintText.classList.add('game__hint-text_visible');
  }
  const hintBtn = document.getElementById('hint-btn') as HTMLButtonElement;
  if (hintBtn) {
    hintBtn.textContent = 'Hide a Hint';
    hintBtn.disabled = false;
  }

  // set buttons state
  const continueBtn = document.getElementById(
    'continue-btn',
  ) as HTMLButtonElement;
  if (continueBtn) {
    continueBtn.classList.add('game__continue-btn_visible');
  }
  const autoCompleteBtn = document.getElementById(
    'autocomplete-btn',
  ) as HTMLButtonElement;
  if (autoCompleteBtn) {
    autoCompleteBtn.classList.add('game__autocomplete-btn_hidden');
  }
  const checkBtn = document.getElementById('check-btn') as HTMLElement;
  if (checkBtn) {
    checkBtn.classList.remove('game__check-btn_visible');
  }
  const currentSentence = getCurrentSentence();
  if (currentSentence === 2) {
    const nextRoundBtn = document.getElementById(
      'next-round-btn',
    ) as HTMLButtonElement;
    if (nextRoundBtn) {
      nextRoundBtn.classList.add('game__next-round-btn_visible');
    }

    if (continueBtn) {
      continueBtn.classList.add('game__continue-btn_visible');
    }

    if (autoCompleteBtn) {
      autoCompleteBtn.classList.add('game__autocomplete-btn_hidden');
    }
  }
}
