import { createElement } from "../utils/createElement";
import { renderForm } from "./form";
import { updateCar } from "../helpers/updateCar";
import { car } from "./car";
import type { Car } from "./car";
import { getSelectCar } from "../state/selectCar";
import { getCarById } from "../state/carsState";
import { editCarHandler } from "../helpers/editCarHandler";

export async function editCarForm(): Promise<HTMLFormElement> {
  const editForm = renderForm('edit-form', 'edit-name', 'edit-color', 'edit-btn', 'Edit Car', true, true);
  const selectedId = getSelectCar();
  let selectedCar;

  if (selectedId) {
    selectedCar = getCarById(selectedId);
    if (selectedCar) {
      const textInp = document.getElementById('edit-name') as HTMLInputElement | null;
      if (textInp) {
        textInp.disabled = false;
        textInp.value = selectedCar.name;
      }
      const colorInp = document.getElementById('edit-color') as HTMLInputElement | null;
      if (colorInp) {
        colorInp.disabled = true;
        colorInp.value = selectedCar.color;
      }
    }
  }

  editForm.addEventListener('submit', async function(e) {
    editCarHandler(e)
  });
  return editForm;
}