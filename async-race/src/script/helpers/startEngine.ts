import { getApiUrl } from "../constants/apiUrl";

export async function startEngine(carId: number) {
  const url = getApiUrl();

  const res = await fetch(
    `${url}/engine?id=${carId}&status=started`,
    { method: 'PATCH' }
  );
  if (!res.ok) {
    throw new Error(`Start failed: ${res.status}`);
  }

  return res.json() as Promise<{ velocity: number; distance: number }>;
}