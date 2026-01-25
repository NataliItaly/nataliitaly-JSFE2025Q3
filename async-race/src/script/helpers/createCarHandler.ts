import { postCar } from "./postCar";
import { car } from "../components/car";
import { garageList } from "../components/garageList";
import { getCarsState } from "../state/carsState";

export async function createCarHandler(carName:string, carColor:string) {
  try {
    const newCar = await postCar({name: carName, color: carColor});

    const oldGarageListEl = document.getElementById('garage-list') as HTMLUListElement | null;
    if (oldGarageListEl) {
      oldGarageListEl.remove();
      const garageMain = document.getElementById('garage-main') as HTMLElement | null;
      if (garageMain) {
        const newGarageListEl = await garageList(getCarsState());
        garageMain.append(newGarageListEl);
      }
      /* const newCarEl = car(newCar);
      garageListEl.append(newCarEl); */
      //addCartToGarageStorage(newCar);
    }
  } catch (err) {
    console.error(err);
  }
}