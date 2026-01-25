import { createElement } from "../utils/createElement";
import { updatePaginationButtons } from "../helpers/updatePaginationButtons";
import { createPrevBtnHandler } from "../helpers/createPrevBtnHandler";
import { createNextBtnHandler } from "../helpers/createNextBtnHandler";
import { getCurrentPage } from "../state/pageState";

export async function garageFooter(): Promise<HTMLElement> {
  const garageFooter = createElement({tag: 'div', className: 'garage__footer', id: 'garage-footer'});
  const garagePrevBtn = createElement({tag: 'button', className: 'garage__btn', id: 'garage-prev-btn', text: 'Prev', attributes: {'type': 'button'}});
  const garageNextBtn = createElement({tag: 'button', className: 'garage__btn', id: 'garage-next-btn', text: 'Next', attributes: {'type': 'button'}});
  garagePrevBtn.addEventListener('click', createPrevBtnHandler(garagePrevBtn, garageNextBtn));
  garageNextBtn.addEventListener('click', createNextBtnHandler(garagePrevBtn, garageNextBtn));

  garageFooter.append(garagePrevBtn, garageNextBtn);
  updatePaginationButtons(garagePrevBtn, garageNextBtn);

  return garageFooter;
}