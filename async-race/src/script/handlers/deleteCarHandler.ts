import { deleteCar } from "../helpers/deleteCar";
import { deleteCarFromState, getCarsState } from "../state/carsState";
import { garageList } from "../components/garageList";

export async function deleteCarHandler(e: MouseEvent) {
  if (!(e.target instanceof HTMLElement)) return;
  const carToDelete = e.target.closest('.car');
  const idToDelete = Number(carToDelete?.id);

  if (idToDelete) {
    const id: number = await deleteCar(idToDelete);
    deleteCarFromState(id);

    const garageListEl = document.getElementById('garage-list') as HTMLUListElement | null;
    if (garageListEl) {
      garageListEl.remove();
      const newGarageListEl = await garageList(getCarsState());
      const garageMain = document.getElementById('garage-main') as HTMLElement | null;
      if (garageMain) {
        garageMain.append(newGarageListEl);
      }
    }
  }
}