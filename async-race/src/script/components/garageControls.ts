import { createElement } from "../utils/createElement";
import { renderForm } from "./form";

export function garageControls(): HTMLElement {
  const garageControls = createElement({tag: 'div', className: 'garage__controls', id: 'garage-controls'});
  const createForm = renderForm('create-form', 'car-name', 'car-color', 'create-btn', 'Create Car');
  const editForm = renderForm('edit-form', 'edit-name', 'edit-color', 'edit-btn', 'Edir Car');
  const controlsRow = createElement({tag: 'div', className: 'garage__controls-row', id: 'controls-row'});
  const raceBtn = createElement({tag: 'button', className: ['form__btn', 'form__btn_race'], id: 'race-btn', text: 'Race', attributes: {'type': 'button'}});
  const resetBtn = createElement({tag: 'button', className: ['form__btn', 'form__btn_reset'], id: 'reset-btn', text: 'Reset', attributes: {'type': 'button'}});
  const generateCarsBtn = createElement({tag: 'button', className: ['form__btn', 'form__btn_generate'], id: 'generate-btn', text: 'Generate Cars', attributes: {'type': 'button'}});

  controlsRow.append(raceBtn, resetBtn, generateCarsBtn);
  garageControls.append(createForm, editForm, controlsRow);

  return garageControls;
}