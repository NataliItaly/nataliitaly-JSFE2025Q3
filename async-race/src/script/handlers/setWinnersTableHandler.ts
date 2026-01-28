import { fetchWinners } from "../helpers/fetchWinners";
import { setWinnersAPIState } from "../state/winnersAPIState";
import type { Car } from "../components/car";
import { getCarsState } from "../state/carsState";
import { setWinnersState, getWinnersState } from "../state/winnersState";
import { updateWinnersTableHandler } from "./updateWinnersTableHandler";

export async function setWinnersTableHandler() {
  const winnersFromAPI = (await fetchWinners()).winners;
  setWinnersAPIState(winnersFromAPI);
  setWinnersState();
  console.log('cars', getCarsState())
  console.log('winners from API', winnersFromAPI)
  console.log('winners', getWinnersState())

  // set total winners count
  const total = (await fetchWinners()).total;
  const winnersCount = document.getElementById('winners-count') as HTMLElement | null;
  if (winnersCount) {
    winnersCount.textContent = `(${total})`;
  }

  updateWinnersTableHandler();
}