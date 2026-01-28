import type { Car } from "../components/car";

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
/*
export function updateWinnersAPIState(car: WinnerAPI) {
  const sameWinner = winners.find(winner => winner.id === car.id);
  console.log('winners from state', winners)
  console.log('id', car.id)
  if (!sameWinner) {
    addWinnerToState(car)
  }
  if (sameWinner) {
    const wins = sameWinner.wins + 1;
    const bestTime = Math.min(sameWinner.time, car.time);
    sameWinner.wins = wins;
    sameWinner.time = bestTime;
  }
} */