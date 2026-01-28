import type { Winner } from "../state/winnersState";
import { createElement } from "../utils/createElement";
import { getWinnersState, getWinnerById } from "../state/winnersState";
import CAR_SVG from '../../assets/images/car-icon2.svg?raw';

export function createWinnerRow(car: Winner) {
  const isInWinnersList = getWinnerById(car.id);

  const tRow = createElement({tag: 'tr', className: 'winners__row'});
  const tdNum = createElement({tag: 'td', className: 'winners__td', text: String(getWinnersState().length)});

  const tdCar = createElement({tag: 'td', className: 'winners__td'});
  const carIcon = createElement({tag: 'span', className: 'car__icon'});
  carIcon.innerHTML = CAR_SVG;
  carIcon.style.color = car.color;
  tdCar.append(carIcon);

  const tdName = createElement({tag: 'td', className: 'winners__td', text: car.name});
  const tdWins = createElement({tag: 'td', className: 'winners__td'});
  const winsCount = isInWinnersList ? isInWinnersList.wins + 1 : 1;
  tdWins.textContent = String(winsCount);

  const tdBestTime = createElement({tag: 'td', className: 'winners__td'});
  const newBestTime = isInWinnersList ? Math.max(isInWinnersList.time, car.time) : car.time;
  tdBestTime.textContent = `${Math.round(newBestTime) / 1000}s`


  tRow.append(tdNum, tdCar, tdName, tdWins, tdBestTime);


  return tRow;
}






