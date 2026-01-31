import { getWinnersState } from "../state/winnersState";
import { createWinnerRow } from "../components/createWinnerRow";
import type { Winner } from "../state/winnersState";

export function updateWinnersTableHandler(winners: Winner[]) {
  const winnersTableBody = document.getElementById('winners-tbody') as HTMLTableElement | null;
  if (winnersTableBody) {
    winnersTableBody.innerHTML = '';

    winners.forEach(winner => {
      const newRow = createWinnerRow(winner);
      winnersTableBody.append(newRow);
    });
  }
}