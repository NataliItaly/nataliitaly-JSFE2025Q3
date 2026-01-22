import type { Car } from "../components/car";
import { getGarageKey } from "../constants/storageKey";

export function addCartToGarageStorage(car: Car): void {
  const garageKey = getGarageKey();
  const garageStorageData = localStorage.getItem(garageKey);
   if (!garageStorageData) {
    throw new Error('Garage is not initialized');
  }
  const garageStorage: Car[] = JSON.parse(garageStorageData);
  garageStorage.push(car);
  localStorage.setItem(garageKey, JSON.stringify(garageStorage));
}

/* if (!garageStorage) {
    const serverData = await fetchCars();
    localStorage.setItem(garageKey, JSON.stringify(serverData));
    return serverData;
  } */