import { getWinnersCurrentPage, decreaseWinnersPageCount } from "../state/winnerspageState";
import { getWinnersState } from "../state/winnersState";
import { updateWinnersPaginationButtons } from "../helpers/updateWinnersPaginationButtons";
import { updateWinnersTableHandler } from "./updateWinnersTableHandler";

export function createWinnersPrevBtnHandler(prevBtn: HTMLButtonElement, nextBtn: HTMLButtonElement) {
  return async function prevBtnHandler() {
    const currentPage = getWinnersCurrentPage();
    const winners = getWinnersState();

    if (currentPage === 1) {
      return;
    }
    decreaseWinnersPageCount();
    //updateWinnersPaginationButtons(prevBtn, nextBtn)
    updateWinnersTableHandler(winners);
  }
}