import { getCurrentPage, getItemsPerPage, decreasePageCount, increasePageCount } from "../state/pageState";
import { garageList } from "../components/garageList";
import { getCarsState } from "../state/carsState";
import { updatePageButtons } from "./updatepageButtons";

export async function prevBtnHandler() {
    const currentPage = getCurrentPage();
    const cars = getCarsState();
    if (currentPage === 1) {
      return;
    }
    decreasePageCount();
    updatePageButtons()
    const oldGarageList = document.getElementById('garage-list') as HTMLUListElement | null;
    if (oldGarageList) {
      oldGarageList.remove();
    }
    const garageMain = document.getElementById('garage-list') as HTMLElement | null;
    if (garageMain) {
      const garageListEl = await garageList(cars);
      garageMain.append(garageListEl);
    }
  }