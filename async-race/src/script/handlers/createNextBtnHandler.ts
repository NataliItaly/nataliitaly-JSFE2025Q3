import { getCurrentPage, getItemsPerPage, increasePageCount } from "../state/pageState";
import { garageList } from "../components/garageList";
import { getCarsState } from "../state/carsState";
import { updatePaginationButtons } from "../helpers/updatePaginationButtons";
import { updateRaceButtons } from "../helpers/updateRaceButtons";

export function createNextBtnHandler(prevBtn: HTMLButtonElement, nextBtn: HTMLButtonElement) {
  return async function nextBtnHandler() {
    const currentPage = getCurrentPage();
    const cars = getCarsState();
    if (currentPage === Math.ceil(cars.length / getItemsPerPage())) {
      return;
    }
    increasePageCount();
    updatePaginationButtons(prevBtn, nextBtn);
    const oldGarageList = document.getElementById('garage-list') as HTMLUListElement | null;
    if (oldGarageList) {
      oldGarageList.remove();
    }
    const garageMain = document.getElementById('garage-main') as HTMLElement | null;
    if (garageMain) {
      const garageListEl = await garageList(cars);
      garageMain.append(garageListEl);
    }

    updateRaceButtons(true, false);
  }
}