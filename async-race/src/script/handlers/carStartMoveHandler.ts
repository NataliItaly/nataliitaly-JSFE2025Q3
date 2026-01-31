import { startHandler } from "./startHandler";
import { updateCarButtons } from "./updateCarButtons";

export async function carStartMoveHandler(e: MouseEvent) {
  if (!(e.target instanceof HTMLElement)) return;
  const currentCar = e.target.closest('.car');
  if (!currentCar) return;

  updateCarButtons(true, false);

  await startHandler(currentCar);
}