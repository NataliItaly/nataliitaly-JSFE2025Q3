import type { Car } from "../components/car";
import { getApiUrl } from "../constants/apiUrl";
import { getSelectCar } from "../state/selectCar";

export async function updateCar(id: number, data: {name: string, color: string}): Promise<Car> {
  const selectedId = getSelectCar();
  const API_URL = getApiUrl();
  const response = await fetch(`${API_URL}/garage/${selectedId}`, {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error('Failed to update car');
  }
  return response.json();
}