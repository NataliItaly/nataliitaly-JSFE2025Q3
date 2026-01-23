import { createElement } from "../utils/createElement";
import { initGarage } from "../state/initGarage";
import { getCurrentPageItems } from "../helpers/getCurrentPageItems";
import { car } from "./car";

export async function garageList(): Promise<HTMLUListElement> {
  const garageList = createElement({tag: 'ul', className: 'garage__list', id: 'garage-list'});

  const carsData = await initGarage();
  if (carsData) {
    const garageCount = document.getElementById('garage-count') as HTMLElement | null;
    if (garageCount) {
      garageCount.textContent = `(${carsData.length})`;
    }
    const currentCars = getCurrentPageItems(carsData);
    currentCars.forEach((data) => {
      const carEl = car({color: data.color, id: String(data.id), name: data.name});
      garageList.append(carEl);
    });
  }
  return garageList;
}