export function carStartHandler(e: MouseEvent) {
    if (!(e.target instanceof HTMLElement)) return;
    const currentCar = e.target.closest('.car');
    if (!currentCar) return;
    const currentCarItem = currentCar.querySelector('.car__item') as HTMLElement | null;
    const currentWay = currentCar.querySelector('.car__way') as HTMLElement | null;
    if (!currentCarItem || !currentWay)  return;

    const wayWidth = currentWay.clientWidth;

    currentCarItem.style.transform = `translateX(${wayWidth}px)`;
    currentCarItem.style.transition = 'transform 4s linear';
  }