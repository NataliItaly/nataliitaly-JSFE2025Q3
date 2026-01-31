import { postCar } from "../helpers/postCar";
import { getCarsState, addCarToState } from "../state/carsState";

export async function createCarHandler(carName:string, carColor:string) {
  try {
    const newCar = await postCar({name: carName, color: carColor});
    addCarToState(newCar);
    console.log(newCar)
    console.log('cars from state', getCarsState())
  } catch (err) {
    console.error(err);
  }
}