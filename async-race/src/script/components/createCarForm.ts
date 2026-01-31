import { renderForm } from "./form";
import { defaultColor } from "../constants/defaultColor";
import { createCarHandler } from "../handlers/createCarHandler";
import { addNewCarToUI } from "../handlers/addNewCarToUI";


export async function createCarForm() {
  const createForm = renderForm('create-form', 'car-name', 'car-color', 'create-btn', 'Create Car');
  createForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    let carName: string = '';
    let carColor: string = '';
    const textInp = document.getElementById('car-name') as HTMLInputElement | null;
    if (!textInp || !textInp.value.trim()) {
      return;
    }
    carName = textInp.value.trim();
    const colorInp = document.getElementById('car-color') as HTMLInputElement | null;
    carColor = colorInp ? colorInp.value : defaultColor;

    await createCarHandler(carName, carColor);
    textInp.value = '';
    if (colorInp) {
      colorInp.value = defaultColor;
    }
    await addNewCarToUI();
  });

  return createForm;
}