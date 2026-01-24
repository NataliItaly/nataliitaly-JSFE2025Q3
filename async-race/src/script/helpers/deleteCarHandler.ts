import { deleteCar } from "./deleteCar";
import { deleteCarFromState } from "../state/carsState";
import { garageList } from "../components/garageList";

export async function deleteCarHandler(e: MouseEvent) {
  console.count('deleteCarHandler called');
  if (!(e.target instanceof HTMLElement)) return;
  const carToDelete = e.target.closest('.car');
  const idToDelete = Number(carToDelete?.id);
  console.log(idToDelete, typeof idToDelete) // correct data, id always > 0

  if (idToDelete) {
    const id: number = await deleteCar(idToDelete);
    deleteCarFromState(id);

    const garageListEl = document.getElementById('garage-list') as HTMLUListElement | null;
    if (garageListEl) {
      garageListEl.remove();
      const newGarageListEl = await garageList();
      const garageMain = document.getElementById('garage-main') as HTMLElement | null;
      if (garageMain) {
        garageMain.append(newGarageListEl);
      }
    }
  }
}