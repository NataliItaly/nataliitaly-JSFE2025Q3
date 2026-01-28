import { getCarsState, getCarById } from "../state/carsState";
import { getCurrentPageItems } from "../helpers/getCurrentPageItems";
import { startHandler } from "./startHandler";
import { createWinnerRow } from "../components/createWinnerRow";
import { fetchWinners } from "../helpers/fetchWinners";
import { getWinnerAPIById, setWinnersAPIState, type WinnerAPI } from "../state/winnersAPIState";
import type {Car} from "../components/car";
import { postWinner } from "../helpers/postWinner";
import { winnerPopupHandler } from "./winnerPopupHandler";
import { addWinnerToState, type Winner } from "../state/winnersState";
import { updateWinnersTableHandler } from "./updateWinnersTableHandler";

export async function startRaceHandler() {
  const cars = getCarsState();
  const currentPageCars = getCurrentPageItems(cars);

  const carElements = currentPageCars.map(car => document.getElementById(String(car.id))).filter(Boolean) as Element[];
  const promises = carElements.map(carEl => startHandler(carEl).then(time => ({
    id: Number(carEl.id), time
  })));

  try {
    const winner = await Promise.any(promises);

    if (winner) {
      // set winner popup
      winnerPopupHandler(winner);

      // create new winner object to post on server
      const isExist = getWinnerAPIById(winner.id);
      const winnerToPost: WinnerAPI = {id: winner.id, time: winner.time, wins: isExist ? isExist.wins + 1 : 1};
      await postWinner(winnerToPost);
      console.log('winner to post', winnerToPost);

      const winnersFromAPI = (await fetchWinners()).winners;
      setWinnersAPIState(winnersFromAPI);
      console.log('winners from API', winnersFromAPI)

      // set total winners count
      const total = (await fetchWinners()).total;
      const winnersCount = document.getElementById('winners-count') as HTMLElement | null;
      if (winnersCount) {
        winnersCount.textContent = `(${total})`;
      }

      // the car of last winner to display in winners table
      const currentWinnerCar: Car | undefined = getCarById(winner.id);
      if (!currentWinnerCar) return;
      console.log('currentWinner', currentWinnerCar)
      const currentWinnerUI: Winner = {
        id: winner.id,
        time: winner.time,
        name: currentWinnerCar.name,
        color: currentWinnerCar.color,
        wins: winnerToPost.wins
      };

      addWinnerToState(currentWinnerUI);

      updateWinnersTableHandler();

    }
  } catch {
    console.log('No winners, all cars crashed');
  }
}