import { fetchCars } from "../helpers/fetchCars";
import { garageList } from "../components/garageList";
import { updatePaginationButtons } from "../helpers/updatePaginationButtons";

export async function addNewCarToUI() {
  const oldGarageListEl = document.getElementById('garage-list') as HTMLUListElement | null;
  if (oldGarageListEl) {
    oldGarageListEl.remove();
    const garageMain = document.getElementById('garage-main') as HTMLElement | null;
    if (garageMain) {
      const carsFromServer = await fetchCars();
      console.log('carsFrom server', carsFromServer)
      const newGarageListEl = await garageList(carsFromServer);
      garageMain.append(newGarageListEl);
    }
  }
  const prevBtn = document.getElementById('garage-prev-btn') as HTMLButtonElement | null;
  const nextBtn = document.getElementById('garage-next-btn') as HTMLButtonElement | null;
  if (prevBtn && nextBtn) {
    updatePaginationButtons(prevBtn, nextBtn)
  }
}