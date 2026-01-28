import { getApiUrl } from "../constants/apiUrl";
import type { WinnerAPI } from "../state/winnersAPIState";

export async function postWinner(data: WinnerAPI): Promise<WinnerAPI> {
  const response = await fetch(`${getApiUrl()}/winners`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    throw new Error('Failed to create car');
  }
  return response.json();
}