import { createElement } from "../utils/createElement";
import CAR_SVG from '../../assets/images/car-icon2.svg?raw';
                  // ../../assets/images/car-icon.svg?raw

export interface Car {
  id: string;
  name: string;
  color?: string;
}

export function car({color, id, name}: Car) {
  const car = createElement({tag: 'li', className: 'car', id: id});

  const carHeader = createElement({tag: 'div', className: 'car__header'});
  const carSelectBtn = createElement({tag: 'button', className: 'car__btn', id: 'car-select-btn', text: 'Select', attributes: {'type': 'button'}});
  const carRemoveBtn = createElement({tag: 'button', className: 'car__btn', id: 'car-remove-btn', text: 'Remove', attributes: {'type': 'button'}});
  const carName = createElement({tag: 'span', className: 'car__name', text: name});
  carHeader.append(carSelectBtn, carRemoveBtn, carName);

  const carMain = createElement({tag: 'div', className: 'car__main'});
  const carStartBtn = createElement({tag: 'button', className: 'car__btn', id: 'car-select-btn', text: 'Go', attributes: {'type': 'button'}});
  const carStopBtn = createElement({tag: 'button', className: 'car__btn', id: 'car-remove-btn', text: 'Stop', attributes: {'type': 'button'}});
  const carItem = createElement({tag: 'div', className: 'car__item', id: id});

  const carIcon = document.createElement('span');
  carIcon.className = 'car__icon';
  carIcon.innerHTML = CAR_SVG;
  carIcon.style.color = color ? color : '#DE1111';
  carItem.append(carIcon);

  const carFlag = createElement({tag: 'div', className: 'car__flag'});

  carMain.append(carStartBtn, carStopBtn, carItem, carFlag);
  car.append(carHeader, carMain);

  return car;
}