import { getCurrentPage, getItemsPerPage, decreasePageCount, increasePageCount } from "../state/pageState";
import { garageList } from "../components/garageList";
import { getCarsState } from "../state/carsState";
import { updatePageButtons } from "./updatepageButtons";

export async function nextBtnHandler() {
  const currentPage = getCurrentPage();
  const cars = getCarsState();
  if (currentPage === Math.ceil(cars.length / getItemsPerPage())) {
    return;
  }
  increasePageCount();
  updatePageButtons();
  const oldGarageList = document.getElementById('garage-list') as HTMLUListElement | null;
  if (oldGarageList) {
    oldGarageList.remove();
  }
  const garageMain = document.getElementById('garage-main') as HTMLElement | null;
  if (garageMain) {
    const garageListEl = await garageList(cars);
    garageMain.append(garageListEl);
  }
}