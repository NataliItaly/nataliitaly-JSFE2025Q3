import { getGameRoundCount, getGameResult, RoundResultWords, getCurrentGameRound, getCurrentRoundWords, getRoundComplete } from "../helpers/gameResultState";

export function updateCheckButton(correctWords: string[]): void {
  const checkBtn = document.getElementById('check-btn') as HTMLElement | null;
  const autoCompleteBtn = document.getElementById('autocomplete-btn') as HTMLElement | null;

  const currentRound = getGameRoundCount();
  const currentGame: RoundResultWords =  getCurrentGameRound();
  const currentResultWords: string[] = getCurrentRoundWords();
  const currentIsComplete = getRoundComplete()
  console.log('currentResultWords', currentResultWords, 'length', currentResultWords.length)
  console.log('correctWords',correctWords)
  console.log(currentResultWords.length === correctWords.length)
  if (currentResultWords.length === correctWords.length && !currentIsComplete) {
    console.log('equal')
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