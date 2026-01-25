import { getApiUrl } from "../constants/apiUrl";

export async function carStartHandler(e: MouseEvent) {
  const url = getApiUrl();
  if (!(e.target instanceof HTMLElement)) return;
  const currentCar = e.target.closest('.car');
  if (!currentCar) return;
  const carId = Number(currentCar.id);
  const currentCarItem = currentCar.querySelector('.car__item') as HTMLElement | null;
  const currentWay = currentCar.querySelector('.car__way') as HTMLElement | null;
  if (!currentCarItem || !currentWay)  return;
  const wayWidth = currentWay.clientWidth;

  try {
    const startResponse = await fetch(
      `${url}/engine?id=${carId}&status=started`,
      { method: 'PATCH' }
    );

    if (!startResponse.ok) {
      throw new Error(`Start error: ${startResponse.status}`);
    }

    const startData = await startResponse.json();
    console.log(startData)
    const {velocity, distance} = startData;
    const time = distance / velocity;
    currentCarItem.style.transform = `translateX(${wayWidth}px)`;
    currentCarItem.style.transition = `transform ${time}ms linear`;

    fetch(`${url}/engine?id=${carId}&status=drive`, { method: 'PATCH' })
      .then(res => {
        if (!res.ok) throw new Error('Drive failed');
      })
      .catch(() => {
        const computed = getComputedStyle(currentCarItem);
        const matrix = new DOMMatrixReadOnly(computed.transform);
        const currentX = matrix.m41;

        currentCarItem.style.transition = 'none';
        currentCarItem.style.transform = `translateX(${currentX}px)`;
      });
  } catch (err) {
    console.error('Car cannot start:', err);
  }
}