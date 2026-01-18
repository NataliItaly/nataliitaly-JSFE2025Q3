import { createElement } from "../utils/createElement";
import { updateCheckButton } from "../helpers/updateCheckButton";
import { setGameWord } from "../helpers/gameResultState";

export function renderSourceBlock(currentDataIndex: number, correctWords: string[]): HTMLElement {
  const sourceBlock = createElement({tag: 'div', className: 'game__source', id: 'source-block'});

  sourceBlock.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const wordElement = target.closest('.sentence__word') as HTMLElement | null;

    if (!wordElement) return;

    const resultRows = document.querySelectorAll('.game__result-row');
    resultRows.forEach(row => {
      const element = row as HTMLElement;
      if (Number(element.id) === currentDataIndex) {
        element.append(wordElement);
      }
    });

    wordElement.classList.add('sentence__word_selected');

    setGameWord(wordElement.textContent);
    updateCheckButton(correctWords);
  });

  sourceBlock.addEventListener('dragover', (event) => {
    event.preventDefault(); // to be abble to drop
    // if (isGuess) return;
    sourceBlock.classList.add('drag-over');
  });

  sourceBlock.addEventListener('dragleave', () => {
    sourceBlock.classList.remove('drag-over');
  });

  sourceBlock.addEventListener('drop', (event) => {
    event.preventDefault();
    sourceBlock.classList.remove('drag-over');

    const wordText = event.dataTransfer?.getData('text/plain');
    if (!wordText) return;

    // find element by text
    const draggedEl = document.querySelector(`.sentence__word.dragging`) as HTMLElement;
    if (!draggedEl) return;

    sourceBlock.appendChild(draggedEl);

    // update buttons state
    updateCheckButton(correctWords);
  });

  return sourceBlock;
}