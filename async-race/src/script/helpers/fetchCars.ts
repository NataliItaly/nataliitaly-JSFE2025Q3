import { setCarsState } from "../state/carsState";
import type { Car } from "../components/car";

export async function fetchCars(): Promise<Car[]> {
  const response = await fetch('http://127.0.0.1:3000/garage');
  const data = await response.json();
  setCarsState(data);
  return data;
}