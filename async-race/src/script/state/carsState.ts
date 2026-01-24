import type { Car } from "../components/car";

let cars: Car[] = [];

export function setCarsState(data: Car[]) {
  cars = data;
}

export function getCarsState() {
  return cars;
}

export function getCarById(id: string) {
  return cars.find(car => String(car.id) === id);
}

export function updateCarsState(id: number, updates: Partial<Car>) {
  const exists = cars.some(car => id === car.id);
  console.log(cars, cars.forEach(car => typeof car.id))
  if (!exists) {
    console.warn(`Car with id ${id} not found`);
    return;
  }

  cars = cars.map(car =>
    car.id === id ? { ...car, ...updates } : car
  );
}

export function deleteCarFromState(id: number) {
  console.log('cars snapshot', JSON.parse(JSON.stringify(cars)));
  console.log('id from state', id) // undefined
  const exist = cars.some(car => car.id === id);
  if (!exist) {
    console.warn(`Car with id ${id} not found`);
    return;
  }
  cars = cars.filter(car => car.id !== id);
  console.log('cars snapshot', JSON.parse(JSON.stringify(cars)));
}

/**
 * Ага, тут как раз очень типичное, но коварное поведение 👀
Разложим по шагам, почему «машина удаляется, но id внезапно undefined».

🔴 Главная проблема №1 — вот эта проверка
if (idToDelete) {

Почему это плохо

idToDelete — число.
А в JS/TS 0 — falsy ❌

Если у тебя:

idToDelete === 0


то код НЕ войдёт в if, даже если это валидный id.

📌 Поэтому ты:

видишь в консоли число

но логика работает «странно»

✅ Правильно проверять так:
if (!Number.isNaN(idToDelete)) {


или

if (carToDelete) {


или

if (idToDelete >= 0) {

🔴 Главная проблема №2 — deletedCar.id === undefined

Вот эта строка — ключевая:

const deletedCar = await deleteCar(idToDelete);
deleteCarFromState(deletedCar.id);

Что здесь происходит

Очень вероятно, что твоя функция deleteCar:

либо ничего не возвращает

либо возвращает пустой ответ

либо API возвращает {}

👉 В итоге:

deletedCar.id === undefined


И ты видишь:

console.log('index from state', id) // undefined


А дальше логично:

cars.some(car => car.id === undefined) // false


и ты ловишь console.warn

✅ Самое простое и правильное решение
❌ НЕ использовать deletedCar.id

Ты уже знаешь id, он у тебя есть:

deleteCarFromState(idToDelete);

✅ Исправленный deleteCarHandler
export async function deleteCarHandler(e: MouseEvent) {
  if (!(e.target instanceof HTMLElement)) return;

  const carToDelete = e.target.closest('.car');
  if (!carToDelete) return;

  const idToDelete = Number(carToDelete.id);
  console.log(idToDelete, typeof idToDelete);

  if (Number.isNaN(idToDelete)) return;

  await deleteCar(idToDelete); // API
  deleteCarFromState(idToDelete); // state

  const garageListEl = document.getElementById('garage-list') as HTMLUListElement | null;
  if (garageListEl) {
    garageListEl.remove();
    const newGarageListEl = await garageList();
    const garageMain = document.getElementById('garage-main');
    garageMain?.append(newGarageListEl);
  }
}

🧠 Дополнительный важный момент

Ты писал:

I see index

⚠️ Это тревожный звоночек.

Если ты используешь:

<li id="0" class="car">


❌ index ≠ id машины

Лучше:
<li id="123" class="car">


где 123 — это car.id из данных, а не позиция в массиве.

✅ Итог

Что именно было не так:

if (idToDelete) — ломается на 0

deletedCar.id — undefined

возможная путаница index vs real id

Ты всё делал логично — просто JS подложил пару классических ловушек 😄
 */