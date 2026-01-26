import { getApiUrl } from "../constants/apiUrl";
import { startEngine } from "./startEngine";
import { driveEngine } from "./driveEngine";

export async function startHandler(currentCar: Element) {
  const carId = Number(currentCar.id);
  const currentCarItem = currentCar.querySelector('.car__item') as HTMLElement | null;
  const currentWay = currentCar.querySelector('.car__way') as HTMLElement | null;
  if (!currentCarItem || !currentWay)  {
    throw new Error('Car elements not found');
  }
  const wayWidth = currentWay.clientWidth;

  const startData = await startEngine(carId);
  if (!startData) {
    throw new Error('Engine not started');
  }

  const {velocity, distance} = startData;
  const time = distance / velocity;

  currentCarItem.style.transform = `translateX(${wayWidth}px)`;
  currentCarItem.style.transition = `transform ${time}ms linear`;

  try {
    await driveEngine(carId);
    return time;
  } catch {
    const computed = getComputedStyle(currentCarItem);
    const matrix = new DOMMatrixReadOnly(computed.transform);
    const currentX = matrix.m41;

    currentCarItem.style.transition = 'none';
    currentCarItem.style.transform = `translateX(${currentX}px)`;

    throw new Error('Car crashed');
  }
}