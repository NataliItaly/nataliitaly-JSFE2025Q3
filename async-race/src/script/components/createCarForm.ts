import { renderForm } from "./form";
import { postCar } from "../helpers/postCar";
import { car } from "./car";
import { addCartToGarageStorage } from "../state/addCartToGarageStorage";
import { getBrightness, isColorTooCloseToBackground } from "../utils/colorSettings";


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
    if (colorInp) {
      carColor = colorInp.value;
    }
    try {
      if (colorInp) {
        const newCar = await postCar({name: carName, color: carColor});

        const garageList = document.getElementById('garage-list') as HTMLUListElement | null;
        if (garageList) {
          const newCarEl = car(newCar);
          garageList.append(newCarEl);
          //addCartToGarageStorage(newCar);
          textInp.value = '';
          colorInp.value = '#DE1111';
        }
      }
    } catch (err) {
      console.error(err);
    }
  });

  return createForm;
}