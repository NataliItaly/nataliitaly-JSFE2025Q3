export function raceResetHandler() {
  const carItems = document.querySelectorAll<HTMLElement>('.car__item');
  carItems.forEach(car => {
    car.style.transform = `translateX(0)`;
    car.style.transition = 'none';
  });
}