import { createElement } from "../utils/createElement";
import CAR_SVG from '../../assets/images/car-icon.svg?raw';

export interface Car {
  color: string;
  id: string;
  name: string;
}

export function car({color, id, name}: Car) {
  const car = createElement({tag: 'div', className: 'car', id: id});
  const carName = createElement({tag: 'span', className: 'car__name', text: name});

  const carIcon = document.createElement('span');
  carIcon.className = 'car__icon';
  carIcon.innerHTML = CAR_SVG;
  carIcon.style.color = color;
  car.append(carIcon, carName);

  return car;
}