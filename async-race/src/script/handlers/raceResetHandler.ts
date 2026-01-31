import { updateRaceButtons } from "../helpers/updateRaceButtons";

export function raceResetHandler() {
  updateRaceButtons(true, false);
  const carItems = document.querySelectorAll<HTMLElement>('.car__item');
  carItems.forEach(car => {
    car.style.transform = `translateX(0)`;
    car.style.transition = 'none';
  });
}