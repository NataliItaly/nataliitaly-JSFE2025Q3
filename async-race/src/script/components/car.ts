import { createElement } from "../utils/createElement";
import CAR_SVG from '../../assets/images/car-icon2.svg?raw';
import { setSelectCar } from "../state/selectCar";
import { selectCarHandler } from "../helpers/selectCarHandler";
import { deleteCarHandler } from "../helpers/deleteCarHandler";
import { defaultColor } from "../constants/defaultColor";
import { carStartHandler } from "../helpers/carStartMoveHandler";

export interface Car {
  id: number;
  name: string;
  color: string;
}

export function car({color=defaultColor, id, name}: Car) {
  const car = createElement({tag: 'li', className: 'car', id: String(id)});
  car.dataset.id = String(id);

  const carHeader = createElement({tag: 'div', className: 'car__header'});
  const carSelectBtn = createElement({tag: 'button', className: 'car__btn', id: 'car-select-btn', text: 'Select', attributes: {'type': 'button'}});
  carSelectBtn.addEventListener('click', selectCarHandler);

  const carRemoveBtn = createElement({tag: 'button', className: 'car__btn', id: 'car-remove-btn', text: 'Remove', attributes: {'type': 'button'}});
  const carName = createElement({tag: 'span', className: 'car__name', text: name});
  carRemoveBtn.addEventListener('click', deleteCarHandler);

  carHeader.append(carSelectBtn, carRemoveBtn, carName);

  const carMain = createElement({tag: 'div', className: 'car__main'});
  const carWay = createElement({tag: 'div', className: 'car__way', id: 'car-way'});
  const carStartBtn = createElement({tag: 'button', className: 'car__btn', id: 'car-start-btn', text: 'Go', attributes: {'type': 'button'}});

  const carStopBtn = createElement({tag: 'button', className: 'car__btn', id: 'car-stop-btn', text: 'Stop', attributes: {'type': 'button'}});
  const carItem = createElement({tag: 'div', className: 'car__item', id: String(id)});

  const carIcon = document.createElement('span');
  carIcon.className = 'car__icon';
  carIcon.innerHTML = CAR_SVG;
  carIcon.style.color = color;
  carItem.append(carIcon);

  const carFlag = createElement({tag: 'div', className: 'car__flag'});
  carWay.append(carFlag);

  carMain.append(carStartBtn, carStopBtn, carItem, carWay);
  car.append(carHeader, carMain);


  carStartBtn.addEventListener('click', carStartHandler);
  carStopBtn.addEventListener('click', function carStopHandler(e: MouseEvent) {
    if (!(e.target instanceof HTMLElement)) return;
    const currentCar = e.target.closest('.car');
    if (!currentCar) return;
    const currentCarItem = currentCar.querySelector('.car__item') as HTMLElement | null;
    if (!currentCarItem)  return;

    currentCarItem.style.transform = `translateX(0)`;
    currentCarItem.style.transition = 'transform 0s linear';
  });

  return car;
}