import { getApiUrl } from "../constants/apiUrl";

export async function driveEngine(carId: number) {
  const url = getApiUrl();

  return fetch(
    `${url}/engine?id=${carId}&status=drive`,
    { method: 'PATCH' }
  ).then(res => {
    if (!res.ok) throw new Error('Drive failed');
  });
}