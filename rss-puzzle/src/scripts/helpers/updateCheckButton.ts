import { getGameRoundCount, getGameResult, RoundResultWords, getCurrentGameRound, getCurrentRoundWords } from "../helpers/gameResultState";

export function updateCheckButton(totalWords: number): void {
  const checkBtn = document.getElementById('check-btn') as HTMLElement | null;
  const autoCompleteBtn = document.getElementById('autocomplete-btn') as HTMLElement | null;

  const currentRound = getGameRoundCount();
  const currentGame: RoundResultWords =  getCurrentGameRound();
  const currentResultWords: string[] = getCurrentRoundWords();
  console.log('currentResultWords', currentResultWords, 'length', currentResultWords.length)
  console.log('total words', totalWords)
  if (currentResultWords.length === totalWords) {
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
  }
}