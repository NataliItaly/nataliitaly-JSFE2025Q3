import { createElement } from "../utils/createElement";
import { initGarage } from "../state/initGarage";
import {car} from "./car";
import { garageList } from "./garageList";
import { getCurrentPage } from "../state/pageState";
import { getCurrentPageItems } from "../helpers/getCurrentPageItems";
import { garageControls } from "./garageControls";
import { garageFooter } from "./garageFooter";
import { getCarsState } from "../state/carsState";
import { winnerPopup } from "./winnerPopup";

export async function garage(): Promise<HTMLElement> {
  const currentPage = getCurrentPage();
  const garageEl = createElement({tag: 'div', className: ['garage', 'garage_active'], id: 'garage'});
  const garageControlsEl = await garageControls();

  const garageTitle = createElement({tag: 'h1', className: 'garage__title', id: 'garage-title', text: 'Garage '});
  const garageTitleSpan = createElement({tag: 'span', className: 'garage__title-span', id: 'garage-count'});
  garageTitle.append(garageTitleSpan);
  const garagePage = createElement({tag: 'div', className: 'garage__page', id: 'garage-page', text: `Page #${currentPage}`});

  const garageMain = createElement({tag: 'main', className: 'garage__main', id: 'garage-main'});
  const carsData = await initGarage();
  if (carsData) {
    const garageListEl = await garageList(carsData);
    garageMain.append(garageListEl);
    garageTitleSpan.textContent = `(${getCarsState().length})`;
  }

  const garageFooterEl = await garageFooter();
  const garagePopup = winnerPopup();

  garageEl.append(garageControlsEl, garageTitle, garagePage, garageMain, garageFooterEl, garagePopup);
  return garageEl;
}