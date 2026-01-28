import type { Car } from "../components/car";
import { getApiUrl } from "../constants/apiUrl";

export async function postCar(data: Omit<Car, 'id'>): Promise<Car> {
  // Omit -to exclude accidentally pass id
  const API_URL = getApiUrl();
  const response = await fetch(`${API_URL}/winners`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error('Failed to create car');
  }
  return response.json();
}