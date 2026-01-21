import type { Car } from "../components/car";
import { fetchCars } from "../helpers/fetchCars";
const GARAGE_KEY = 'garage';

export async function initGarage(): Promise<Car[]> {
  const garageStorage = localStorage.getItem(GARAGE_KEY);
  if (!garageStorage) {
    const serverData = await fetchCars();
    localStorage.setItem(GARAGE_KEY, JSON.stringify(serverData));
    return serverData;
  }
  return JSON.parse(garageStorage);
}