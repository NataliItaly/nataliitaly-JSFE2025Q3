import { createElement } from "../utils/createElement";
import { updateWinnersPaginationButtons } from "../helpers/updateWinnersPaginationButtons";
import { createWinnersNextBtnHandler } from "../handlers/createWinnersNextBtnHandler";
import { createWinnersPrevBtnHandler } from "../handlers/createWinnersPrevBtnHandler";

export async function winnersFooter(): Promise<HTMLElement> {
  const winnersFooter = createElement({tag: 'div', className: 'winners__footer', id: 'winners-footer'});
  const winnersPrevBtn = createElement({tag: 'button', className: 'winners__btn', id: 'winners-prev-btn', text: 'Prev', attributes: {'type': 'button'}});
  const winnersNextBtn = createElement({tag: 'button', className: 'winners__btn', id: 'winners-next-btn', text: 'Next', attributes: {'type': 'button'}});
  winnersPrevBtn.addEventListener('click', createWinnersPrevBtnHandler(winnersPrevBtn, winnersNextBtn));
  winnersNextBtn.addEventListener('click', createWinnersNextBtnHandler(winnersPrevBtn, winnersNextBtn));

  winnersFooter.append(winnersPrevBtn, winnersNextBtn);
  updateWinnersPaginationButtons(winnersPrevBtn, winnersNextBtn);

  return winnersFooter;
}