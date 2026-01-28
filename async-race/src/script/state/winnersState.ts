import type { Car } from "../components/car";
import type { WinnerAPI } from "./winnersAPIState";


export interface Winner extends Car, WinnerAPI {}

let winners: Winner[] = [];

export function setWinnersState(data: Winner[]) {
  winners = data;
}

export function getWinnersState() {
  return winners;
}

export function addWinnerToState(car: Winner) {
  const sameWinner = winners.find(winner => winner.id === car.id);
  console.log('in state winne', sameWinner)
  if (!sameWinner) {
    addWinnerToState(car)
  }
  if (sameWinner) {
    const wins = sameWinner.wins + 1;
    const time = Math.min(sameWinner.time, car.time);
    sameWinner.wins = wins;
    sameWinner.time = time;
  }
}

export function getWinnerById(id: number) {
  return winners.find(winner => winner.id === id);
}


