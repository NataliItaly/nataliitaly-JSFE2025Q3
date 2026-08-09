import { getApiUrl } from "../constants/apiUrl";

export async function driveEngine(id: number) {
  const url = getApiUrl();

  return fetch(
    `${url}/engine?id=${id}&status=drive`,
    { method: 'PATCH' }
  ).then(res => {
    if (!res.ok) throw new Error('Drive failed');
  });
}