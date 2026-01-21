import { createElement } from "../utils/createElement";
import { fetchCars } from "../helpers/fetchCars";

export async function garage() {
  const garageEl = createElement({tag: 'div', className: 'garage', id: 'garage'});

  const carsData = await fetchCars();
  if (carsData) {
    carsData.forEach(data => {
      const car = createElement({tag: 'div', className: 'car', text: data.name});
      garageEl.append(car);
    });
  }

  return garageEl;
}