import { getWinnersState } from "../state/winnersState";
import { createWinnerRow } from "../components/createWinnerRow";
import type { Winner } from "../state/winnersState";
import { getCurrentPageItems } from "../helpers/getCurrentPageItems";
import { getWinnersCurrentPage, getWinnersItemsPerPage } from "../state/winnerspageState";
import { updateWinnersPaginationButtons } from "../helpers/updateWinnersPaginationButtons";

export function updateWinnersTableHandler(winners: Winner[]) {
  const winnersTableBody = document.getElementById('winners-tbody') as HTMLTableElement | null;
  if (winnersTableBody) {
    winnersTableBody.innerHTML = '';

    const currentWinners = getCurrentPageItems(winners, getWinnersCurrentPage, getWinnersItemsPerPage);

    currentWinners.forEach((winner, i) => {
      const newRow = createWinnerRow(winner, i);
      winnersTableBody.append(newRow);
    });
  }

  const prevBtn = document.getElementById('winners-prev-btn') as HTMLButtonElement | null;
  const nextBtn = document.getElementById('winners-next-btn') as HTMLButtonElement | null;
  if (prevBtn && nextBtn) {
    updateWinnersPaginationButtons(prevBtn, nextBtn)
  }
}