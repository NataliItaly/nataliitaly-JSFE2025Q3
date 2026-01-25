import { postCar } from "./postCar";
import { car } from "../components/car";
import { garageList } from "../components/garageList";
import { getCarsState, addCarToState } from "../state/carsState";
import { updatePaginationButtons } from "./updatePaginationButtons";

export async function createCarHandler(carName:string, carColor:string) {
  try {
    const newCar = await postCar({name: carName, color: carColor});
    addCarToState(newCar);
    const oldGarageListEl = document.getElementById('garage-list') as HTMLUListElement | null;
    if (oldGarageListEl) {
      oldGarageListEl.remove();
      const garageMain = document.getElementById('garage-main') as HTMLElement | null;
      if (garageMain) {
        const newGarageListEl = await garageList(getCarsState());
        garageMain.append(newGarageListEl);
      }
    }
    const prevBtn = document.getElementById('garage-prev-btn') as HTMLButtonElement | null;
    const nextBtn = document.getElementById('garage-next-btn') as HTMLButtonElement | null;
    if (prevBtn && nextBtn) {
      updatePaginationButtons(prevBtn, nextBtn)
    }
  } catch (err) {
    console.error(err);
  }
}