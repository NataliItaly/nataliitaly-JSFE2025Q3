import { createElement } from "../utils/createElement";
import { createCarForm } from "./createCarForm";
import { editCarForm } from "./editCarForm";
import { generateHundredCars } from "../handlers/generateHundredCarsHandler";
import { raceResetHandler } from "../handlers/raceResetHandler";
import { startRaceHandler } from "../handlers/startRaceHandler";

export async function garageControls(): Promise<HTMLElement> {
  const garageControls = createElement({tag: 'div', className: 'garage__controls', id: 'garage-controls'});
  const createForm = await createCarForm();
  const editForm = await editCarForm();
  const controlsRow = createElement({tag: 'div', className: 'garage__controls-row', id: 'controls-row'});
  const raceBtn = createElement({tag: 'button', className: ['form__btn', 'form__btn_race'], id: 'race-btn', text: 'Race', attributes: {'type': 'button'}});
  const resetBtn = createElement({tag: 'button', className: ['form__btn', 'form__btn_reset'], id: 'reset-btn', text: 'Reset', attributes: {'type': 'button'}});
  resetBtn.disabled = true;
  const generateCarsBtn = createElement({tag: 'button', className: ['form__btn', 'form__btn_generate'], id: 'generate-btn', text: 'Generate Cars', attributes: {'type': 'button'}});

  raceBtn.addEventListener('click', startRaceHandler);

  resetBtn.addEventListener('click', raceResetHandler);

  generateCarsBtn.addEventListener('click', generateHundredCars);

  controlsRow.append(raceBtn, resetBtn, generateCarsBtn);
  garageControls.append(createForm, editForm, controlsRow);

  return garageControls;
}