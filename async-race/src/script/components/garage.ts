import { createElement } from "../utils/createElement";
import { initGarage } from "../state/initGarage";
import {car} from "./car";
import { garageList } from "./garageList";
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

  const garageMain = createElement({tag: 'main', className: 'garage__main', id: 'garage-main'});
  const garageListEl = await garageList();
  garageMain.append(garageListEl);

  const garageFooterEl = garageFooter();

  garageEl.append(garageControlsEl, garageTitle, garagePage, garageMain, garageFooterEl);
  return garageEl;
}