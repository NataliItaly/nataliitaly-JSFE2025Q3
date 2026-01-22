import { createElement } from "../utils/createElement";
import { initGarage } from "../state/initGarage";
import {car} from "./car";
import { getPageCount } from "../state/pageState";
import { getCurrentPageItems } from "../helpers/getCurrentPageItems";
import { garageControls } from "./garageControls";
import { garageFooter } from "./garageFooter";

export async function garage(): Promise<HTMLElement> {
  const currentPage = getPageCount();
  const garageEl = createElement({tag: 'div', className: 'garage', id: 'garage'});
  const garageControlsEl = await garageControls();

  const garageTitle = createElement({tag: 'h1', className: 'garage__title', id: 'garage-title', text: 'Garage '});
  const garageTitleSpan = createElement({tag: 'span', className: 'garage__title-span', id: 'garage-count'});
  garageTitle.append(garageTitleSpan);
  const garagePage = createElement({tag: 'div', className: 'garage__page', text: `Page #${currentPage}`});

  const garageList = createElement({tag: 'ul', className: 'garage__list', id: 'garage-list'});

  const carsData = await initGarage();
  if (carsData) {
    garageTitleSpan.textContent = `(${carsData.length})`;
    const currentCars = getCurrentPageItems(carsData);
    currentCars.forEach((data, i) => {
      const carEl = car({color: data.color, id: String(i), name: data.name});
      garageList.append(carEl);
    });
  }

  const garageFooterEl = garageFooter();

  garageEl.append(garageControlsEl, garageTitle, garagePage, garageList, garageFooterEl);
  return garageEl;
}