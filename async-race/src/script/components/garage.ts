import { createElement } from "../utils/createElement";
import { initGarage } from "../helpers/initGarage";
import {car} from "./car";

export async function garage(): Promise<HTMLElement> {
  const garageEl = createElement({tag: 'div', className: 'garage', id: 'garage'});
  const garageTitle = createElement({tag: 'h1', className: 'garage__title', id: 'garage-title', text: 'Garage '});
  const garageTitleSpan = createElement({tag: 'span', className: 'garage__title-span', id: 'garage-count'});
  garageTitle.append(garageTitleSpan);
  const garagePage = createElement({tag: 'div', className: 'garage__page'});



  const carsData = await initGarage();
  if (carsData) {
    garageTitleSpan.textContent = `(${carsData.length})`;
    carsData.forEach((data, i) => {
      const carEl = car({color: data.color, id: String(i), name: data.name});
      garageEl.append(carEl);
    });
  }

  return garageEl;
}