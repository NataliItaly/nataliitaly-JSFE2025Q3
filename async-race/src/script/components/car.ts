import { createElement } from "../utils/createElement";
import CAR_SVG from '../../assets/images/car-icon2.svg?raw';
import { selectCarHandler } from "../handlers/selectCarHandler";
import { deleteCarHandler } from "../handlers/deleteCarHandler";
import { defaultColor } from "../constants/defaultColor";
import { carStartMoveHandler } from "../handlers/carStartMoveHandler";
import { carStopMoveHandler } from "../handlers/carStopMoveHandler";

export interface Car {
  id: number;
  name: string;
  color: string;
}

export function car({color=defaultColor, id, name}: Car) {
  const car = createElement({tag: 'li', className: 'car', id: String(id)});
  car.dataset.name = name;

  const carHeader = createElement({tag: 'div', className: 'car__header'});
  const carSelectBtn = createElement({tag: 'button', className: 'car__btn', id: `car-select-btn-${id}`, text: 'Select', attributes: {'type': 'button'}});
  carSelectBtn.addEventListener('click', selectCarHandler);

  const carRemoveBtn = createElement({tag: 'button', className: 'car__btn', id: `car-remove-btn-${id}`, text: 'Remove', attributes: {'type': 'button'}});
  const carName = createElement({tag: 'span', className: 'car__name', text: name});
  carRemoveBtn.addEventListener('click', deleteCarHandler);

  carHeader.append(carSelectBtn, carRemoveBtn, carName);

  const carMain = createElement({tag: 'div', className: 'car__main'});
  const carWay = createElement({tag: 'div', className: 'car__way', id: 'car-way'});
  const carStartBtn = createElement({tag: 'button', className: 'car__btn', id: `car-start-btn-${id}`, text: 'Go', attributes: {'type': 'button'}});

  const carStopBtn = createElement({tag: 'button', className: 'car__btn', id: `car-stop-btn-${id}`, text: 'Stop', attributes: {'type': 'button'}});
  carStopBtn.disabled = true;
  const carItem = createElement({tag: 'div', className: 'car__item', id: String(id)});

  const carIcon = createElement({tag: 'span', className: 'car__icon'});
  carIcon.innerHTML = CAR_SVG;
  carIcon.style.color = color;
  carItem.append(carIcon);

  const carFlag = createElement({tag: 'div', className: 'car__flag'});
  carWay.append(carFlag);

  carMain.append(carStartBtn, carStopBtn, carItem, carWay);
  car.append(carHeader, carMain);


  carStartBtn.addEventListener('click', carStartMoveHandler);
  carStopBtn.addEventListener('click', carStopMoveHandler);

  return car;
}