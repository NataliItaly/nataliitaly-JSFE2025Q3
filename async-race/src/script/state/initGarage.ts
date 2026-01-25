import type { Car } from "../components/car";
import { fetchCars } from "../helpers/fetchCars";
import { getGarageKey } from "../constants/storageKey";
import { setCarsState } from "./carsState";

export async function initGarage(): Promise<Car[]> {
  const garageKey = getGarageKey();
  /* const garageStorage = localStorage.getItem(garageKey);
  if (!garageStorage) {
    const serverData = await fetchCars();
    localStorage.setItem(garageKey, JSON.stringify(serverData));
    return serverData;
  }
  return JSON.parse(garageStorage); */

  const serverData = await fetchCars();
  if (serverData) {
    setCarsState(serverData);
  }
  //localStorage.setItem(garageKey, JSON.stringify(serverData));
  return serverData;
}