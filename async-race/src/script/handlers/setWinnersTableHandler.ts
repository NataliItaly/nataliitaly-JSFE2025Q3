import { fetchWinners } from "../helpers/fetchWinners";
import { setWinnersAPIState } from "../state/winnersAPIState";
import { setWinnersState } from "../state/winnersState";
import { updateWinnersTableHandler } from "./updateWinnersTableHandler";

export async function setWinnersTableHandler() {
  const winnersFromAPI = (await fetchWinners()).winners;
  setWinnersAPIState(winnersFromAPI);
  setWinnersState();

  // set total winners count
  const total = (await fetchWinners()).total;
  const winnersCount = document.getElementById('winners-count') as HTMLElement | null;
  if (winnersCount) {
    winnersCount.textContent = `(${total})`;
  }

  updateWinnersTableHandler();
}