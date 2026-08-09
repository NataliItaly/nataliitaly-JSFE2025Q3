import { startHandler } from "./startHandler";
import { updateCarButtons } from "./updateCarButtons";

export async function carStartMoveHandler(e: MouseEvent) {
  if (!(e.target instanceof HTMLElement)) return;
  const currentCar = e.target.closest('.car');
  if (!currentCar) return;
  console.log()

  updateCarButtons(true, false, currentCar.id);

  await startHandler(currentCar);
}