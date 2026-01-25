import { getApiUrl } from "../constants/apiUrl";
import { startHandler } from "./startHandler";

export async function carStartHandler(e: MouseEvent) {
  if (!(e.target instanceof HTMLElement)) return;
  const currentCar = e.target.closest('.car');
  if (!currentCar) return;
  await startHandler(currentCar);
}