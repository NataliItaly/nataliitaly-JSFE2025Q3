import { getCurrentPage } from "../state/pageState";
import { getCarsState } from "../state/carsState";
import { getItemsPerPage } from "../state/pageState";

export function updatePaginationButtons(prevBtn: HTMLButtonElement, nextBtn: HTMLButtonElement) {
  const currentPage = getCurrentPage();
  const cars = getCarsState();

  const pageCount = document.getElementById('garage-page')  as HTMLElement | null;
  if (pageCount) {
    pageCount.textContent = `Page #${currentPage}`;
  }
  if (prevBtn && nextBtn) {
    prevBtn.disabled = currentPage <= 1;
    nextBtn.disabled = currentPage >= Math.ceil(cars.length / getItemsPerPage());
  }
}