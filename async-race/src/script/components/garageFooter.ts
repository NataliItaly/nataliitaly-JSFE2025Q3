import { createElement } from "../utils/createElement";

export function garageFooter(): HTMLElement {
  const garageFooter = createElement({tag: 'div', className: 'garage__footer', id: 'garage-footer'});
  const garagePrevBtn = createElement({tag: 'button', className: 'garage__btn', id: 'garage-prev-btn', text: 'Prev', attributes: {'type': 'button'}});
  const garageNextBtn = createElement({tag: 'button', className: 'garage__btn', id: 'garage-next-btn', text: 'Next', attributes: {'type': 'button'}});
  garageFooter.append(garagePrevBtn, garageNextBtn);

  return garageFooter;
}