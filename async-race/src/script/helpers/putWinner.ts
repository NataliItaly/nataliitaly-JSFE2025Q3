import { getApiUrl } from "../constants/apiUrl";
import type { WinnerAPI } from "../state/winnersAPIState";

export async function putWinner(data: WinnerAPI): Promise<WinnerAPI> {
  const response = await fetch(`${getApiUrl()}/winners/${data.id}`, {
    method: 'PUT',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error('Failed to update car');
  }
  return response.json();
}