import type { Car } from "../components/car";
import { fetchCars } from "../helpers/fetchCars";
import { setCarsState } from "./carsState";

export async function initGarage(): Promise<Car[]> {
  const serverData = await fetchCars();
  if (serverData) {
    setCarsState(serverData);
  }
  //localStorage.setItem(garageKey, JSON.stringify(serverData));
  return serverData;
}