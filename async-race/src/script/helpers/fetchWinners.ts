import { getApiUrl } from "../constants/apiUrl";
import { setWinnersState, type Winner } from "../state/winnersState";
import type { WinnerAPI } from "../state/winnersAPIState";
import { setWinnersAPIState } from "../state/winnersAPIState";

export async function fetchWinners() {
  const url = getApiUrl();
  const response = await fetch(`${url}/winners`);
  const total = Number(response.headers.get('X-Total-Count'));

  if (!response.ok) {
    throw new Error('Failed to fetch winners');
  }


  const winners: WinnerAPI[] = await response.json();
  setWinnersAPIState(winners);
  return { winners, total};
}