import { createElement } from "../utils/createElement";

export function renderResultBlock() {
  const resultBlock = createElement({tag: 'div', className: 'game__result'});
  for (let i = 0; i < 10; i++) {
    const resultRow = createElement({tag: 'div', id: String(i), className: 'game__result-row'});
    //resultRow.dataset.count = String(i + 1);
    resultBlock.append(resultRow)
  }
  return resultBlock;
}