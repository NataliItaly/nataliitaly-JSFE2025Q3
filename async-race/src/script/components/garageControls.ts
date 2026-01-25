import { createElement } from "../utils/createElement";
import { renderForm } from "./form";
import {car} from "./car";
import { addCartToGarageStorage } from "../state/addCartToGarageStorage";
import { postCar } from "../helpers/postCar";
import { createCarForm } from "./createCarForm";
import { editCarForm } from "./editCarForm";
import { getRandomColor, getRandomBrand } from "../helpers/generateCarRandomData";
import { createCarHandler } from "../helpers/createCarHandler";
import { generateHundredCars } from "../helpers/generateHundredCarsHandler";
import { getCarsState } from "../state/carsState";
import { getCurrentPageItems } from "../helpers/getCurrentPageItems";
import { startHandler } from "../helpers/startHandler";

export async function garageControls(): Promise<HTMLElement> {
  const garageControls = createElement({tag: 'div', className: 'garage__controls', id: 'garage-controls'});
  const createForm = await createCarForm();
  const editForm = await editCarForm();
  const controlsRow = createElement({tag: 'div', className: 'garage__controls-row', id: 'controls-row'});
  const raceBtn = createElement({tag: 'button', className: ['form__btn', 'form__btn_race'], id: 'race-btn', text: 'Race', attributes: {'type': 'button'}});
  const resetBtn = createElement({tag: 'button', className: ['form__btn', 'form__btn_reset'], id: 'reset-btn', text: 'Reset', attributes: {'type': 'button'}});
  const generateCarsBtn = createElement({tag: 'button', className: ['form__btn', 'form__btn_generate'], id: 'generate-btn', text: 'Generate Cars', attributes: {'type': 'button'}});

  raceBtn.addEventListener('click', async function startRaceHandler() {
    const cars = getCarsState();
    const currentPageCars = getCurrentPageItems(cars);

    const carElements = currentPageCars.map(car => document.getElementById(String(car.id))).filter(Boolean) as Element[];
    const promises = carElements.map(carEl => startHandler(carEl).then(time => ({
      carId: Number(carEl.id), time
    })));

    const results = await Promise.allSettled(promises);
  });
  generateCarsBtn.addEventListener('click', generateHundredCars);

  controlsRow.append(raceBtn, resetBtn, generateCarsBtn);
  garageControls.append(createForm, editForm, controlsRow);

  return garageControls;
}