import { createElement } from "../utils/createElement";
import { getCurrentPage, getItemsPerPage, decreasePageCount, increasePageCount } from "../state/pageState";
import { getCarsState } from "../state/carsState";
import { garageList } from "./garageList";
import { updatePageButtons } from "../helpers/updatepageButtons";

export async function garageFooter(): Promise<HTMLElement> {
  const garageFooter = createElement({tag: 'div', className: 'garage__footer', id: 'garage-footer'});
  const garagePrevBtn = createElement({tag: 'button', className: 'garage__btn', id: 'garage-prev-btn', text: 'Prev', attributes: {'type': 'button'}});

  const currentPage = getCurrentPage();
  const cars = getCarsState();

  garagePrevBtn.addEventListener('click', async function() {
    console.log('page', currentPage)
    if (currentPage === 1) {
      return;
    }
    decreasePageCount();
    updatePageButtons()
    const oldGarageList = document.getElementById('garage-list') as HTMLUListElement | null;
    if (oldGarageList) {
      oldGarageList.remove();
    }
    const garageMain = document.getElementById('garage-list') as HTMLUListElement | null;
    if (garageMain) {
      const garageListEl = await garageList(cars);
      garageMain.append(garageListEl);
    }
  });

  const garageNextBtn = createElement({tag: 'button', className: 'garage__btn', id: 'garage-next-btn', text: 'Next', attributes: {'type': 'button'}});
  garageNextBtn.addEventListener('click', async function() {
    if (currentPage === Math.ceil(cars.length / getItemsPerPage())) {
      return;
    }
    increasePageCount();
    updatePageButtons();
    const oldGarageList = document.getElementById('garage-list') as HTMLUListElement | null;
    if (oldGarageList) {
      oldGarageList.remove();
    }
    const garageMain = document.getElementById('garage-main') as HTMLElement | null;
    if (garageMain) {
      const garageListEl = await garageList(cars);
      garageMain.append(garageListEl);
    }
  });

  updatePageButtons();
  garageFooter.append(garagePrevBtn, garageNextBtn);

  return garageFooter;
}