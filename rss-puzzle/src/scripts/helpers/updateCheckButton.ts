export function updateCheckButton() {
  const checkBtn = document.getElementById('check-btn') as HTMLElement | null;
  const autoCompleteBtn = document.getElementById('autocomplete-btn') as HTMLElement | null;

  if (resultWords.length === totalWords) {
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