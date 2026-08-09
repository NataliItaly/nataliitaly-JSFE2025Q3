import { fetchWinners } from "../helpers/fetchWinners";
import { setWinnersAPIState } from "../state/winnersAPIState";
import { getWinnersState, setWinnersState } from "../state/winnersState";
import { updateWinnersTableHandler } from "./updateWinnersTableHandler";

export async function setWinnersTableHandler() {
  const serverData = await fetchWinners();
  const winnersFromAPI = serverData.winners;
  setWinnersAPIState(winnersFromAPI);
  setWinnersState();

  // set total winners count
  const total = serverData.winners.length;
  const winnersCount = document.getElementById('winners-count') as HTMLElement | null;
  if (winnersCount) {
    winnersCount.textContent = `(${total})`;
  }
  const winners = getWinnersState();
  updateWinnersTableHandler(winners);
}