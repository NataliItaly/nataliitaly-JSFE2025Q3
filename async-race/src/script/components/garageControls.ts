import { createElement } from "../utils/createElement";
import { renderForm } from "./form";
import {car} from "./car";
import { addCartToGarageStorage } from "../state/addCartToGarageStorage";
import { postCar } from "../helpers/postCar";
import { createCarForm } from "./createCarForm";
import { editCarForm } from "./editCarForm";
import { getRandomColor, getRandomBrand } from "../helpers/generateCarRandomData";
import { createCarHandler } from "../helpers/createCarHandler";
import { generateHundredCars } from "../helpers/generateHundredCarsHandler";
import { getCarsState, getCarById } from "../state/carsState";
import { getCurrentPageItems } from "../helpers/getCurrentPageItems";
import { startHandler } from "../helpers/startHandler";
import { createWinnerRow } from "./createWinnerRow";

export async function garageControls(): Promise<HTMLElement> {
  const garageControls = createElement({tag: 'div', className: 'garage__controls', id: 'garage-controls'});
  const createForm = await createCarForm();
  const editForm = await editCarForm();
  const controlsRow = createElement({tag: 'div', className: 'garage__controls-row', id: 'controls-row'});
  const raceBtn = createElement({tag: 'button', className: ['form__btn', 'form__btn_race'], id: 'race-btn', text: 'Race', attributes: {'type': 'button'}});
  const resetBtn = createElement({tag: 'button', className: ['form__btn', 'form__btn_reset'], id: 'reset-btn', text: 'Reset', attributes: {'type': 'button'}});
  const generateCarsBtn = createElement({tag: 'button', className: ['form__btn', 'form__btn_generate'], id: 'generate-btn', text: 'Generate Cars', attributes: {'type': 'button'}});

  raceBtn.addEventListener('click', async function startRaceHandler() {
    const cars = getCarsState();
    const currentPageCars = getCurrentPageItems(cars);

    const carElements = currentPageCars.map(car => document.getElementById(String(car.id))).filter(Boolean) as Element[];
    const promises = carElements.map(carEl => startHandler(carEl).then(time => ({
      carId: Number(carEl.id), time
    })));

    try {
      const winner = await Promise.any(promises);

      if (winner) {
        console.log(winner);
        const winnerObj = getCarById(winner.carId);
        if (!winnerObj) return;
        const winnerPopup = document.getElementById('winner-popup') as HTMLElement | null;
        if (winnerPopup) {
          winnerPopup.classList.add('winner_visible');
          const winnerName = winnerPopup.querySelector('.winner__name') as HTMLElement | null;
          if (winnerName) {
            winnerName.textContent = winnerObj.name;
          }
          const winnerId = winnerPopup.querySelector('.winner__id') as HTMLElement | null;
          if (winnerId) {
            winnerId.textContent = `ID: ${String(winner.carId)}`;
          }
          const winnerTime = winnerPopup.querySelector('.winner__time') as HTMLElement | null;
          if (winnerTime && winner.time) {
            winnerTime.textContent = `Time: ${String(Math.round(winner.time) / 1000)}s`;
          }

          const newWinnersRow = createWinnerRow(winnerObj, winner.time);
          const winnersTbody = document.getElementById('winners-tbody') as HTMLElement | null;
          if (winnersTbody) {
            winnersTbody.append(newWinnersRow);
          }

          setTimeout(() => {
            winnerPopup?.classList.remove('winner_visible')
          }, 4000)
        }
      }
    } catch {
      console.log('No winners, all cars crashed');
    }
  });
  generateCarsBtn.addEventListener('click', generateHundredCars);

  controlsRow.append(raceBtn, resetBtn, generateCarsBtn);
  garageControls.append(createForm, editForm, controlsRow);

  return garageControls;
}