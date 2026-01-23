import { setSelectCar } from "../state/selectCar";
import { getCarById } from "../state/carsState";
import type { Car } from "../components/car";

export function selectCarHandler(e: MouseEvent) {
  if (!(e.target instanceof HTMLElement)) return;
  const selectedCarEl = e.target.closest('.car') as HTMLElement | null;
  if (selectedCarEl) {
    const selectedId = selectedCarEl.dataset.id;
    console.log(selectedId)
    if (selectedId) {
      setSelectCar(selectedId);
      const selectedCar: Car | undefined = getCarById(selectedId);
      console.log(selectedCar) // undefined
      if (selectedCar) {

        const textInp = document.getElementById('edit-name') as HTMLInputElement | null;
        if (textInp) {
          textInp.disabled = false;
          textInp.value = selectedCar.name;
          textInp.focus();
        }
        const colorInp = document.getElementById('edit-color') as HTMLInputElement | null;
        if (colorInp) {
          colorInp.disabled = false;
          colorInp.value = selectedCar.color;
        }
      }

    }
  }
}