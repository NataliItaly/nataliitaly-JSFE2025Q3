import { getWinnersState } from "../state/winnersState";
import { createWinnerRow } from "../components/createWinnerRow";

export function updateWinnersTableHandler() {
  const winnersTable = document.getElementById('winners-table') as HTMLTableElement | null;
  if (winnersTable) {
    winnersTable.innerHTML = '';
    const winners = getWinnersState();
    winners.forEach(winner => {
      const newRow = createWinnerRow(winner);
      winnersTable.append(newRow);
    });
  }
}