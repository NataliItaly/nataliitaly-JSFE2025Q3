import { createElement } from "../utils/createElement";
import { setIsGuess, getIsGuess } from "../helpers/dragHandlers";
//import { syncResultWords } from "../utils/syncResultWord";
import { updateCheckButton } from "../helpers/updateCheckButton";
import { getCurrentRoundWords, setGameWord } from "../helpers/gameResultState";

export function renderResultBlock(correctWords: string[]): HTMLElement {
  const resultBlock = createElement({tag: 'div', className: 'game__result'});
  for (let i = 0; i < 2; i++) {
    const resultRow = createElement({tag: 'div', id: String(i), className: 'game__result-row'});
    resultBlock.append(resultRow)
  }

  resultBlock.addEventListener('dragover', (event) => {
    const block = event.target as HTMLElement;
    if (block.classList.contains('game__result-row')) {
      event.preventDefault(); // to be abble to drop
      if (getIsGuess()) return;
        block.classList.add('drag-over');
    }
  });

  resultBlock.addEventListener('dragleave', (event) => {
    const block = event.target as HTMLElement;
    if (block.classList.contains('game__result-row')) {
      block.classList.remove('drag-over');
    }
  });

  resultBlock.addEventListener('drop', (event) => {
    const block = event.target as HTMLElement;
    if (block.classList.contains('game__result-row')) {
      event.preventDefault();
      block.classList.remove('drag-over');

      const wordText = event.dataTransfer?.getData('text/plain');
      if (!wordText) return;

      // find element by text
      const draggedEl = document.querySelector(`.sentence__word.dragging`) as HTMLElement;
      if (!draggedEl) return;

      block.appendChild(draggedEl);
      setGameWord(draggedEl.textContent);


      // update buttons state
      updateCheckButton(correctWords);
    }
  });

  resultBlock.addEventListener('dragover', (event) => event.preventDefault());

  return resultBlock;
}
