import { createElement } from "../utils/createElement";

export interface Car {
  color: string;
  id: number;
  name: string;
}

export function car() {
  const car = createElement({tag: 'div', className: 'car', text: 'car'});
}