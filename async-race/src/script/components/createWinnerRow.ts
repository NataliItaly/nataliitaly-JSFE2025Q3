import type { Winner } from "../state/winnersState";
import { createElement } from "../utils/createElement";
import { getWinnersState, getWinnerById } from "../state/winnersState";
import CAR_SVG from '../../assets/images/car-icon2.svg?raw';

export function createWinnerRow(car: Winner) {
  const tRow = createElement({tag: 'tr', className: 'winners__row'});
  const tdNum = createElement({tag: 'td', className: 'winners__td', text: String(getWinnersState().length)});

  const tdCar = createElement({tag: 'td', className: 'winners__td'});
  const carIcon = createElement({tag: 'span', className: 'car__icon'});
  carIcon.innerHTML = CAR_SVG;
  carIcon.style.color = car.color;
  tdCar.append(carIcon);

  const tdName = createElement({tag: 'td', className: 'winners__td', text: car.name});
  const tdWins = createElement({tag: 'td', className: 'winners__td'});
  const winsCount = car.wins;
  tdWins.textContent = String(winsCount);

  const tdBestTime = createElement({tag: 'td', className: 'winners__td'});
  const newBestTime = car.time;
  tdBestTime.textContent = `${Math.round(newBestTime) / 1000}s`


  tRow.append(tdNum, tdCar, tdName, tdWins, tdBestTime);


  return tRow;
}






