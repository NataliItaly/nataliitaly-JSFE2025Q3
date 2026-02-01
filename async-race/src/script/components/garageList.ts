import { createElement } from "../utils/createElement";
import { getCurrentPageItems } from "../helpers/getCurrentPageItems";
import { car } from "./car";
import type { Car } from "./car";
import { getCarsState } from "../state/carsState";
import { getCurrentPage, getItemsPerPage } from "../state/pageState";

export async function garageList(carsData: Car[]): Promise<HTMLUListElement> {
  const garageList = createElement({tag: 'ul', className: 'garage__list', id: 'garage-list'});
  const garageCount = document.getElementById('garage-count') as HTMLElement | null;
  if (garageCount) {
    garageCount.textContent = `(${getCarsState().length})`;
  }
  const currentCars = getCurrentPageItems(carsData, getCurrentPage, getItemsPerPage);
  currentCars.forEach((data) => {
    const carEl = car({color: data.color, id: data.id, name: data.name});
    garageList.append(carEl);
  });

  return garageList;
}