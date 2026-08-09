export interface WinnerAPI {
  id: number;
  wins: number;
  time: number;
}

let winnersAPI: WinnerAPI[] = [];

export function setWinnersAPIState(data: WinnerAPI[]) {
  winnersAPI = data;
}

export function getWinnersAPIState() {
  return winnersAPI;
}

export function addWinnerAPIToState(car: WinnerAPI) {
  winnersAPI.push(car);
}

export function getWinnerAPIById(id: number) {
  return winnersAPI.find(winner => winner.id === id);
}
