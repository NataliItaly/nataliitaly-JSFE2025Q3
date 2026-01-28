import type { Car } from "../components/car";
import { getCarsState } from "./carsState";
import { getWinnersAPIState } from "./winnersAPIState";
import type { WinnerAPI } from "./winnersAPIState";


export interface Winner extends Car, WinnerAPI {}

let winners: Winner[] = [];

export function setWinnersState() {
  const cars = getCarsState();
  const winnersAPI = getWinnersAPIState();

  winners = winnersAPI.map(winnerAPI => {
    const car = cars.find(car => car.id === winnerAPI.id);
    if (!car) return null;
    return {...car, ...winnerAPI}
  }).filter((winner): winner is Winner => winner !== null);
}

export function getWinnersState() {
  return winners;
}

export function addWinnerToState(car: Winner) {
  const sameWinner = winners.find(winner => winner.id === car.id);
  console.log('in state winne', sameWinner)
  if (!sameWinner) {
    winners.push(car);
    return;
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


