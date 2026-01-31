import { updateCarButtons } from "./updateCarButtons";

export function carStopMoveHandler(e: MouseEvent) {
  if (!(e.target instanceof HTMLElement)) return;
  const currentCar = e.target.closest('.car');
  if (!currentCar) return;
  const currentCarItem = currentCar.querySelector('.car__item') as HTMLElement | null;
  if (!currentCarItem)  return;

  updateCarButtons(false, true, currentCar.id);

  currentCarItem.style.transform = `translateX(0)`;
  currentCarItem.style.transition = 'transform 0s linear';
}