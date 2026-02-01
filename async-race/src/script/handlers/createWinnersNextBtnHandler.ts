import { getWinnersCurrentPage, getWinnersItemsPerPage, increaseWinnersPageCount } from "../state/winnerspageState";
import { getWinnersState } from "../state/winnersState";
import { updateWinnersPaginationButtons } from "../helpers/updateWinnersPaginationButtons"
import { updateWinnersTableHandler } from "./updateWinnersTableHandler";

export function createWinnersNextBtnHandler(prevBtn: HTMLButtonElement, nextBtn: HTMLButtonElement) {
  return async function nextBtnHandler() {
    const currentPage = getWinnersCurrentPage();
    const winners = getWinnersState();
    if (currentPage === Math.ceil(winners.length / getWinnersItemsPerPage())) {
      return;
    }
    increaseWinnersPageCount();
    //updateWinnersPaginationButtons(prevBtn, nextBtn);
    updateWinnersTableHandler(winners);
  }
}