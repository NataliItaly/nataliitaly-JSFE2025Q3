import { createElement, createButtonElement } from "../utils/createElement.js";
import { isHintAllowed, toggleHintAllowed, isHint, setHint, toggleHint } from "../helpers/hintsState.js";

export function renderHintsBlock(text: string): HTMLElement {
  const hintsBlock = createElement({tag: 'div', className: 'game__hint'});
  const hintToggle = createButtonElement({className: 'button_tool game__hint-toggle', id: 'hint-toggle', type: 'button', text: '✔'});
  hintToggle.title = 'Toggle Hint';

  const hintBtn = createButtonElement({className: 'game__hint-btn', id: 'hint-btn', type: 'button', text: 'Get a Hint', isDisabled: true});
  const hintText = createElement({tag: 'p', className: 'game__hint-text', id: 'hint-text', text: text});
  hintsBlock.append(hintText, hintBtn, hintToggle);

  hintToggle.addEventListener('click', function() {
    toggleHintAllowed();
    setHint(false);
    hintText.classList.remove('game__hint-text_visible');
    hintBtn.disabled = !isHintAllowed();
    if (!isHintAllowed()) {
      hintBtn.textContent = 'Get a Hint';
    }
    hintToggle.textContent = isHintAllowed() ? '⊘' : '✔';
  });

  hintBtn.addEventListener('click', function() {
    const isAllowed = isHintAllowed();
    if (isAllowed) {
      hintText.classList.toggle('game__hint-text_visible');
      hintBtn.textContent = isHint() ? 'Get a Hint' : 'Hide a Hint';
      toggleHint();
    }
  });
  return hintsBlock;
}