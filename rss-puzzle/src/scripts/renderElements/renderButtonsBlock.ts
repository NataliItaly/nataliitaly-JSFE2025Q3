import { createButtonElement, createElement } from "../utils/createElement";

export function renderButtonsBlock(): HTMLElement {
  const buttonsBlock = createElement({tag: 'div', className: 'game__buttons'});
  const checkBtn = createButtonElement({className: 'game__check-btn', id: 'check-btn', type: 'button', text: 'Check'});
  const autoCompleteBtn = createButtonElement({className: 'game__autocomplete-btn', id: 'autocomplete-btn', type: 'button', text: 'Autocomplete'});
  const continueBtn = createButtonElement({className: 'game__continue-btn', id: 'continue-btn', type: 'button', text: 'Continue'});
  buttonsBlock.append(checkBtn, autoCompleteBtn, continueBtn);

  return buttonsBlock;
}