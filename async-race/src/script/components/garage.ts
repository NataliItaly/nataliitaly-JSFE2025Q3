import { createElement } from "../utils/createElement";
import { fetchCars } from "../helpers/fetchCars";
import {car} from "./car";

export async function garage() {
  const garageEl = createElement({tag: 'div', className: 'garage', id: 'garage'});

  const carsData = await fetchCars();
  if (carsData) {
    carsData.forEach((data, i) => {
      const carEl = car({color: data.color, id: String(i), name: data.name});
      garageEl.append(carEl);
    });
  }

  return garageEl;
}