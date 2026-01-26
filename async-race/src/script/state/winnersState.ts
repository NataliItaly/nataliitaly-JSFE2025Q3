import type { Car } from "../components/car";


export interface Winner extends Car {
  wins: number;
  bestTime: number;
}

let winners: Winner[] = [];

/* export function setWinnersState(data: Car[]) {
  winners = data;
}
 */
export function getWinnersState() {
  return winners;
}

export function addWinnerToState(car: Winner) {
  winners.push(car);
}

export function getWinnerById(id: number) {
  return winners.find(winner => winner.id === id);
}

export function updateWinnersState(winner: Winner) {
  const exists = winners.some(winner => id === winner.id);
  if (!exists) {
    console.warn(`Car with id ${id} not found`);
    return;
  }

  winners = winners.map(winner =>
    winner.id === id ? { ...winner, ...updates } : winner
  );
}

