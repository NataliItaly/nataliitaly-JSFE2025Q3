import { getCarsState, getCarById } from "../state/carsState";
import { getCurrentPageItems } from "../helpers/getCurrentPageItems";
import { startHandler } from "./startHandler";
import { getWinnerAPIById, type WinnerAPI } from "../state/winnersAPIState";
import type {Car} from "../components/car";
import { postWinner } from "../helpers/postWinner";
import { putWinner } from "../helpers/putWinner";
import { winnerPopupHandler } from "./winnerPopupHandler";
import { addWinnerToState, getWinnersState, type Winner } from "../state/winnersState";
import { updateWinnersTableHandler } from "./updateWinnersTableHandler";
import { setWinnersTableHandler } from "./setWinnersTableHandler";
import { updateRaceButtons } from "../helpers/updateRaceButtons";
import { getCurrentPage, getItemsPerPage } from "../state/pageState";

export async function startRaceHandler() {
  const App = document.getElementById('app') as HTMLElement | null;
  if (App) {
    App.style.pointerEvents = 'none';
  }
  updateRaceButtons(false, true)
  const cars = getCarsState();
  const currentPageCars = getCurrentPageItems(cars, getCurrentPage, getItemsPerPage);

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
       // the car of last winner to display in winners table
      const currentWinnerCar: Car | undefined = getCarById(winner.id);
      if (!currentWinnerCar) return;
      const currentWinnerUI: Winner = {
        id: winner.id,
        time: winner.time,
        name: currentWinnerCar.name,
        color: currentWinnerCar.color,
        wins: isExist ? isExist.wins + 1 : 1
      };

      addWinnerToState(currentWinnerUI);

      if (isExist) {
        const winnerToPut: WinnerAPI = {id: winner.id, time: winner.time, wins: isExist.wins + 1};
        await putWinner(winnerToPut);

      } else {
        const winnerToPost: WinnerAPI = {id: winner.id, time: winner.time, wins: 1};
        await postWinner(winnerToPost);
      }

      setWinnersTableHandler();

      addWinnerToState(currentWinnerUI);

      updateWinnersTableHandler(getWinnersState());

      if (App) {
        App.style.pointerEvents = '';
      }
    }
  } catch {
    console.log('No winners, all cars crashed');
  }
}