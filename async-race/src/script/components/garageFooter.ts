import { createElement } from "../utils/createElement";
import { getCarsState } from "../state/carsState";
import { updatePageButtons } from "../helpers/updatepageButtons";
import { prevBtnHandler } from "../helpers/prevBtnHandler";
import { nextBtnHandler } from "../helpers/nextBtnHandler";

export async function garageFooter(): Promise<HTMLElement> {
  const garageFooter = createElement({tag: 'div', className: 'garage__footer', id: 'garage-footer'});
  const garagePrevBtn = createElement({tag: 'button', className: 'garage__btn', id: 'garage-prev-btn', text: 'Prev', attributes: {'type': 'button'}});

  garagePrevBtn.addEventListener('click', prevBtnHandler);

  const garageNextBtn = createElement({tag: 'button', className: 'garage__btn', id: 'garage-next-btn', text: 'Next', attributes: {'type': 'button'}});
  garageNextBtn.addEventListener('click', nextBtnHandler);

  garageFooter.append(garagePrevBtn, garageNextBtn);
  updatePageButtons();

  return garageFooter;
}