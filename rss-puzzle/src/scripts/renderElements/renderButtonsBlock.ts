import { createButtonElement, createElement } from "../utils/createElement";

export function renderButtonsBlock(): HTMLElement {
  const buttonsBlock = createElement({tag: 'div', className: 'game__buttons'});
  const checkBtn = createButtonElement({className: 'game__check-btn', id: 'check-btn', type: 'button', text: 'Check'});
  const autoCompleteBtn = createButtonElement({className: 'game__autocomplete-btn', id: 'autocomplete-btn', type: 'button', text: 'Autocomplete'});
  buttonsBlock.append(checkBtn, autoCompleteBtn);

  return buttonsBlock;
}