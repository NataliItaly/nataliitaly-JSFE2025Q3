import type { Car } from "../components/car";
import { getApiUrl } from "../constants/apiUrl";

export async function deleteCar(id: number): Promise<number> {
  const API_URL = getApiUrl();
  await fetch(`${API_URL}/garage/${id}`, {
    method: 'DELETE',
    headers: {'Content-Type': 'application/json'},
  });

  return id;
}