import { createElement } from "../utils/createElement";
import { initGarage } from "../helpers/initGarage";
import {car} from "./car";
import { getPageCount } from "../state/pageState";
import { getCurrentPageItems } from "../helpers/getCurrentPageItems";
import { renderForm } from "./form";

export async function garage(): Promise<HTMLElement> {
  const currentPage = getPageCount();
  const garageEl = createElement({tag: 'div', className: 'garage', id: 'garage'});

  const garageControls = createElement({tag: 'div', className: 'garage__controls', id: 'garage-controls'});
  const createForm = renderForm('create-form', 'car-name', 'car-color', 'create-btn', 'Create Car');
  const editForm = renderForm('edit-form', 'edit-name', 'edit-color', 'edit-btn', 'Edir Car');
  const controlsRow = createElement({tag: 'div', className: 'garage__controls-row', id: 'controls-row'});
  const raceBtn = createElement({tag: 'button', className: ['form__btn', 'form__btn_race'], id: 'race-btn', text: 'Race', attributes: {'type': 'button'}});
  const resetBtn = createElement({tag: 'button', className: ['form__btn', 'form__btn_reset'], id: 'reset-btn', text: 'Reset', attributes: {'type': 'button'}});
  const generateCarsBtn = createElement({tag: 'button', className: ['form__btn', 'form__btn_generate'], id: 'generate-btn', text: 'Generate Cars', attributes: {'type': 'button'}});

  controlsRow.append(raceBtn, resetBtn, generateCarsBtn);
  garageControls.append(createForm, editForm, controlsRow);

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

  const garageFooter = createElement({tag: 'div', className: 'garage__footer', id: 'garage-footer'});
  const garagePrevBtn = createElement({tag: 'button', className: 'garage__btn', id: 'garage-prev-btn', text: 'Prev', attributes: {'type': 'button'}});
  const garageNextBtn = createElement({tag: 'button', className: 'garage__btn', id: 'garage-next-btn', text: 'Next', attributes: {'type': 'button'}});
  garageFooter.append(garagePrevBtn, garageNextBtn);

  garageEl.append(garageControls, garageTitle, garagePage, garageList, garageFooter);
  return garageEl;
}