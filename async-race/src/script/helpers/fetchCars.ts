import { getApiUrl } from "../constants/apiUrl";
import { setCarsState } from "../state/carsState";
import type { Car } from "../components/car";

export async function fetchCars(): Promise<Car[]> {
  const url = getApiUrl();
  const response = await fetch(`${url}/garage`);
  const data = await response.json();
  setCarsState(data);
  return data;
}