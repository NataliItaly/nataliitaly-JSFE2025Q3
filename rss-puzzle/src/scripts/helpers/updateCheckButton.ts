import { getCurrentRoundWords, getRoundComplete } from './gameResultState';

export function updateCheckButton(correctWords: string[]): void {
  const checkBtn = document.getElementById('check-btn') as HTMLElement;
  const autoCompleteBtn = document.getElementById(
    'autocomplete-btn',
  ) as HTMLElement;

  const currentResultWords: string[] = getCurrentRoundWords();
  const currentIsComplete = getRoundComplete();

  if (currentResultWords.length === correctWords.length && !currentIsComplete) {
    if (checkBtn) {
      checkBtn.classList.add('game__check-btn_visible');
    }
    if (autoCompleteBtn) {
      autoCompleteBtn.classList.add('game__autocomplete-btn_hidden');
    }
  } else {
    if (checkBtn) {
      checkBtn.classList.remove('game__check-btn_visible');
    }
    if (autoCompleteBtn) {
      autoCompleteBtn.classList.remove('game__autocomplete-btn_hidden');
    }
  }
}
