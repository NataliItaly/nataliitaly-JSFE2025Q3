import { getWinnersCurrentPage, getWinnersItemsPerPage } from "../state/winnerspageState";
import { getWinnersState } from "../state/winnersState";

export function updateWinnersPaginationButtons(prevBtn: HTMLButtonElement, nextBtn: HTMLButtonElement) {
  const currentPage = getWinnersCurrentPage();
  const cars = getWinnersState();

  const pageCount = document.getElementById('winners-page')  as HTMLElement | null;
  if (pageCount) {
    pageCount.textContent = `Page #${currentPage}`;
  }
  if (prevBtn && nextBtn) {
    prevBtn.disabled = currentPage <= 1;
    nextBtn.disabled = currentPage >= Math.ceil(cars.length / getWinnersItemsPerPage());
  }
}