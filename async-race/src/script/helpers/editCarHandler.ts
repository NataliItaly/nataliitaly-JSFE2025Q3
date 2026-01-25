import { car } from "../components/car";
import { getCarById } from "../state/carsState";
import { getSelectCar } from "../state/selectCar";
import { updateCar } from "./updateCar";
import { getCarsState, updateCarsState } from "../state/carsState";
import { garageList } from "../components/garageList";

export async function editCarHandler(e: SubmitEvent) {
  e.preventDefault();
  const carId = getSelectCar();
  if (!carId) return;
  const selectedCar = getCarById(carId);
  if (!selectedCar) return;

  const textInp = document.getElementById('edit-name') as HTMLInputElement | null;
  if (!textInp || !textInp.value) {
    return;
  }
  const colorInp = document.getElementById('edit-color') as HTMLInputElement | null;
  if (!colorInp) return;
  const carName = textInp.value.trim();
  const carColor = colorInp ? colorInp.value : selectedCar.color;

  try {
    console.log('updated', getCarsState())
    const updatedCar = await updateCar(Number(carId), {name: carName, color: carColor});
    updateCarsState(updatedCar.id, updatedCar);

    const garageListEl = document.getElementById('garage-list') as HTMLUListElement | null;
    if (garageListEl) {
      garageListEl.remove();
      const newGarageListEl = await garageList(getCarsState());
      const garageMain = document.getElementById('garage-main') as HTMLElement | null;
      if (garageMain) {
        garageMain.append(newGarageListEl);
      }

      textInp.value = '';
      colorInp.value = '#000000';
      textInp.disabled = true;
      colorInp.disabled = true;
    }
  } catch (err) {
    console.error(err);
  }
}