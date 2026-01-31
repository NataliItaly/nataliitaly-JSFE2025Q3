import { getRandomBrand, getRandomColor } from "../helpers/generateCarRandomData";
import { createCarHandler } from "./createCarHandler";
import { addNewCarToUI } from "./addNewCarToUI";

export async function generateHundredCars() {
  for (let i = 0; i < 100; i++) {
    const randomCarBrand = getRandomBrand();
    const randomColor = getRandomColor();

    await createCarHandler(randomCarBrand, randomColor);
  }
  await addNewCarToUI();
}