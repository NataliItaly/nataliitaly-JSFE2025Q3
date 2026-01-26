import type { Car } from "../components/car";


export interface Winner extends Car {
  wins: number;
  bestTime: number;
}

let winners: Winner[] = [];

export function getWinnersState() {
  return winners;
}

export function addWinnerToState(car: Winner) {
  winners.push(car);
}

export function getWinnerById(id: number) {
  return winners.find(winner => winner.id === id);
}

export function updateWinnersState(car: Winner) {
  const sameWinner = winners.find(winner => winner.id === car.id);
  console.log('winners from state', winners)
  console.log('id', car.id)
  if (!sameWinner) {
    addWinnerToState(car)
  }
  if (sameWinner) {
    const wins = sameWinner.wins + 1;
    const bestTime = Math.max(sameWinner.bestTime, car.bestTime);
    sameWinner.wins = wins;
    sameWinner.bestTime = bestTime;
  }
}

