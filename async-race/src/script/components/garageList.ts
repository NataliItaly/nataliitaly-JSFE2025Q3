import { createElement } from "../utils/createElement";
import { initGarage } from "../state/initGarage";
import { getCurrentPageItems } from "../helpers/getCurrentPageItems";
import { car } from "./car";
import type { Car } from "./car";
import { getCarsState } from "../state/carsState";

export async function garageList(carsData: Car[]): Promise<HTMLUListElement> {
  const garageList = createElement({tag: 'ul', className: 'garage__list', id: 'garage-list'});
console.log('cars data', carsData)
  const garageCount = document.getElementById('garage-count') as HTMLElement | null; // null
  if (garageCount) {
    garageCount.textContent = `(${getCarsState().length})`;
  }
  const currentCars = getCurrentPageItems(carsData);
  currentCars.forEach((data) => {
    const carEl = car({color: data.color, id: data.id, name: data.name});
    garageList.append(carEl);
  });

  return garageList;
}